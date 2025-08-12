import axios from 'axios';

interface TicketRelationship {
  type: string;
  guid: string;
  object: string;
  typePrefix: string;
  timestamp: string;
  purchaseDate: string;
}

class FGAService {
  private fgaApiUrl: string;
  private storeId: string;
  private clientId: string;
  private clientSecret: string;
  private tokenIssuer: string;
  private accessToken: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor() {
    this.fgaApiUrl = process.env.EXPO_PUBLIC_FGA_API_URL || 'https://api.fga.us';
    this.storeId = process.env.EXPO_PUBLIC_FGA_STORE_ID || '';
    this.clientId = process.env.EXPO_PUBLIC_FGA_CLIENT_ID || '';
    this.clientSecret = process.env.EXPO_PUBLIC_FGA_CLIENT_SECRET || '';
    this.tokenIssuer = process.env.EXPO_PUBLIC_FGA_TOKEN_ISSUER || '';
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && this.tokenExpiry && new Date() < this.tokenExpiry) {
      return this.accessToken;
    }

    try {
      const response = await axios.post(`https://${this.tokenIssuer}/oauth/token`, {
        client_id: this.clientId,
        client_secret: this.clientSecret,
        grant_type: 'client_credentials',
        audience: 'https://api.us1.fga.dev/'
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      this.accessToken = response.data.access_token;
      this.tokenExpiry = new Date(Date.now() + (response.data.expires_in * 1000));
      
      return this.accessToken;
    } catch (error) {
      console.error('Error getting FGA access token:', error);
      throw error;
    }
  }

  private parseTicketObject(ticketObject: string): TicketRelationship {
    const guid = ticketObject.replace('tickets:', '');
    const parts = guid.split('-');
    const typePrefix = parts[0];
    const timestamp = parts[1];
    
    const typeMap: { [key: string]: string } = {
      'adt': 'Adult Day Pass',
      'chd': 'Child Day Pass',
      'sen': 'Senior Day Pass',
      'fam': 'Family Pass',
      'day': 'Day Pass',
      'weekend': 'Weekend Pass',
      'season': 'Season Pass'
    };
    
    return {
      type: typeMap[typePrefix] || guid,
      guid: guid,
      object: ticketObject,
      typePrefix: typePrefix,
      timestamp: timestamp,
      purchaseDate: timestamp ? new Date(parseInt(timestamp)).toLocaleDateString() : 'Unknown'
    };
  }

  async getUserTicketRelationships(userId: string): Promise<TicketRelationship[]> {
    try {
      const token = await this.getAccessToken();
      
      const response = await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/list-objects`,
        {
          tuple_key: {
            user: `user:${userId}`,
            relation: 'can_view',
            object: 'tickets:*'
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return (response.data.objects || []).map(this.parseTicketObject);
    } catch (error) {
      console.error('Error getting user ticket relationships:', error);
      return [];
    }
  }

  async getUserPurchasedTickets(userId: string): Promise<TicketRelationship[]> {
    try {
      const token = await this.getAccessToken();
      
      const response = await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/list-objects`,
        {
          tuple_key: {
            user: `user:${userId}`,
            relation: 'purchased',
            object: 'tickets:*'
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return (response.data.objects || []).map(this.parseTicketObject);
    } catch (error) {
      console.error('Error getting user purchased tickets:', error);
      return [];
    }
  }

  async getUserUsedTickets(userId: string): Promise<TicketRelationship[]> {
    try {
      const token = await this.getAccessToken();
      
      const response = await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/list-objects`,
        {
          tuple_key: {
            user: `user:${userId}`,
            relation: 'used',
            object: 'tickets:*'
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return (response.data.objects || []).map(this.parseTicketObject);
    } catch (error) {
      console.error('Error getting user used tickets:', error);
      return [];
    }
  }

  async createTicketPurchase(userId: string, ticketId: string, ticketName: string, transactionId: string): Promise<{ success: boolean; ticketGuid?: string; object?: string }> {
    try {
      const token = await this.getAccessToken();
      
      // Generate unique GUID for this ticket instance
      const ticketGuid = this.generateTicketGuid(ticketId);
      
      const response = await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/write`,
        {
          writes: {
            tuple_keys: [{
              user: `user:${userId}`,
              relation: 'purchased',
              object: `tickets:${ticketGuid}`
            }]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log(`Created purchase tuple for user ${userId}, ticket ${ticketId}, GUID ${ticketGuid}, transaction ${transactionId}`);
      
      return {
        success: true,
        ticketGuid: ticketGuid,
        object: `tickets:${ticketGuid}`
      };
    } catch (error) {
      console.error('Error creating ticket purchase tuple:', error);
      return {
        success: false
      };
    }
  }

  private generateTicketGuid(ticketType: string): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 9);
    
    // Create type prefix (3 characters)
    const typePrefix = ticketType
      .replace(/[^a-zA-Z0-9]/g, '')
      .substr(0, 3)
      .toLowerCase();
    
    return `${typePrefix}-${timestamp}-${random}`;
  }

  async claimTicket(userId: string, ticketObject: string): Promise<boolean> {
    try {
      const token = await this.getAccessToken();
      
      // Remove the purchased relationship
      await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/write`,
        {
          deletes: {
            tuple_keys: [{
              user: `user:${userId}`,
              relation: 'purchased',
              object: ticketObject
            }]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Add the claimed relationship
      await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/write`,
        {
          writes: {
            tuple_keys: [{
              user: `user:${userId}`,
              relation: 'claimed',
              object: ticketObject
            }]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log(`Claimed ticket ${ticketObject} for user ${userId}`);
      return true;
    } catch (error) {
      console.error('Error claiming ticket:', error);
      return false;
    }
  }

  async useTicket(userId: string, ticketObject: string): Promise<boolean> {
    try {
      const token = await this.getAccessToken();
      
      // Remove the claimed relationship
      await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/write`,
        {
          deletes: {
            tuple_keys: [{
              user: `user:${userId}`,
              relation: 'claimed',
              object: ticketObject
            }]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Add the used relationship
      await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/write`,
        {
          writes: {
            tuple_keys: [{
              user: `user:${userId}`,
              relation: 'used',
              object: ticketObject
            }]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log(`Used ticket ${ticketObject} for user ${userId}`);
      return true;
    } catch (error) {
      console.error('Error using ticket:', error);
      return false;
    }
  }

  async deleteTicket(userId: string, ticketObject: string): Promise<boolean> {
    try {
      const token = await this.getAccessToken();
      
      const response = await axios.post(
        `${this.fgaApiUrl}/stores/${this.storeId}/write`,
        {
          deletes: {
            tuple_keys: [{
              user: `user:${userId}`,
              relation: '*',
              object: ticketObject
            }]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log(`Deleted ticket ${ticketObject} for user ${userId}`);
      return true;
    } catch (error) {
      console.error('Error deleting ticket:', error);
      return false;
    }
  }
}

export default new FGAService(); 