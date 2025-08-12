import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Card, Button, Badge } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useNavigation } from '@react-navigation/native';
import FGAService from '../services/FGAService';

interface Ticket {
  id: string;
  name: string;
  price: number;
  description: string;
}

const tickets: Ticket[] = [
  { id: 'day', name: 'Day Pass', price: 49.99, description: 'Unlimited rides for one day' },
  { id: 'weekend', name: 'Weekend Pass', price: 89.99, description: 'All weekend access' },
  { id: 'season', name: 'Season Pass', price: 199.99, description: 'Visit all season' },
];

const TicketsScreen: React.FC = () => {
  const { user } = useAuth();
  const { addToCart, getCartCount } = useCart();
  const navigation = useNavigation();
  const [userTicketRelationships, setUserTicketRelationships] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadTicketRelationships();
  }, []);

  const loadTicketRelationships = async () => {
    if (!user?.sub) return;
    
    try {
      const relationships = await FGAService.getUserTicketRelationships(user.sub);
      setUserTicketRelationships(relationships);
    } catch (error) {
      console.error('Error loading ticket relationships:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTicketRelationships();
    setRefreshing(false);
  };

  const handleAddToCart = (ticket: Ticket) => {
    addToCart(ticket);
    Alert.alert(
      'Added to Cart',
      `${ticket.name} has been added to your cart!`,
      [
        { text: 'Continue Shopping', style: 'default' },
        { 
          text: 'View Cart', 
          onPress: () => navigation.navigate('Checkout' as never)
        }
      ]
    );
  };

  const handleViewCart = () => {
    navigation.navigate('Checkout' as never);
  };

  return (
    <View style={styles.container}>
      {/* Header with Cart */}
      <View style={styles.header}>
        <Text style={styles.title}>Select Your Tickets</Text>
        <TouchableOpacity style={styles.cartButton} onPress={handleViewCart}>
          <MaterialIcons name="shopping-cart" size={24} color="#c3002f" />
          {getCartCount() > 0 && (
            <Badge style={styles.cartBadge}>{getCartCount()}</Badge>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* FGA Relationships Info */}
        {userTicketRelationships.length > 0 && (
          <Card style={styles.infoCard}>
            <Card.Content>
              <Text style={styles.infoTitle}>Your Ticket Access</Text>
              <Text style={styles.infoText}>
                You have {userTicketRelationships.length} ticket relationship(s) in FGA
              </Text>
            </Card.Content>
          </Card>
        )}

        {/* Available Tickets */}
        <View style={styles.ticketsContainer}>
          {tickets.map((ticket) => (
            <Card key={ticket.id} style={styles.ticketCard}>
              <Card.Content>
                <View style={styles.ticketHeader}>
                  <Text style={styles.ticketName}>{ticket.name}</Text>
                  <Text style={styles.ticketPrice}>${ticket.price.toFixed(2)}</Text>
                </View>
                <Text style={styles.ticketDescription}>{ticket.description}</Text>
                
                <View style={styles.ticketFeatures}>
                  <View style={styles.feature}>
                    <MaterialIcons name="check-circle" size={16} color="#4CAF50" />
                    <Text style={styles.featureText}>Unlimited rides</Text>
                  </View>
                  <View style={styles.feature}>
                    <MaterialIcons name="check-circle" size={16} color="#4CAF50" />
                    <Text style={styles.featureText}>Priority access</Text>
                  </View>
                  <View style={styles.feature}>
                    <MaterialIcons name="check-circle" size={16} color="#4CAF50" />
                    <Text style={styles.featureText}>Mobile entry</Text>
                  </View>
                </View>
              </Card.Content>
              <Card.Actions style={styles.cardActions}>
                <Button
                  mode="contained"
                  onPress={() => handleAddToCart(ticket)}
                  style={styles.addButton}
                  labelStyle={styles.addButtonText}
                >
                  Add to Cart
                </Button>
              </Card.Actions>
            </Card>
          ))}
        </View>

        {/* Important Information */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <Text style={styles.infoTitle}>Important Information</Text>
            <Text style={styles.infoText}>
              • Tickets are non-refundable and non-transferable{'\n'}
              • Valid photo ID required for entry{'\n'}
              • Children under 3 enter free{'\n'}
              • Prices include all applicable taxes{'\n'}
              • Mobile tickets will be sent to your email
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Floating Cart Button */}
      {getCartCount() > 0 && (
        <TouchableOpacity style={styles.floatingCartButton} onPress={handleViewCart}>
          <MaterialIcons name="shopping-cart" size={24} color="white" />
          <Text style={styles.floatingCartText}>View Cart ({getCartCount()})</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#c3002f',
  },
  scrollView: {
    flex: 1,
  },
  ticketsContainer: {
    padding: 20,
  },
  ticketCard: {
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  ticketName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  ticketPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#c3002f',
  },
  ticketDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  ticketFeatures: {
    marginBottom: 15,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  cardActions: {
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  addButton: {
    backgroundColor: '#c3002f',
    borderRadius: 20,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  infoCard: {
    margin: 20,
    marginTop: 0,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  floatingCartButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#c3002f',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  floatingCartText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default TicketsScreen; 