import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const LandingScreen: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigation = useNavigation();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigation.navigate('Main' as never);
    } else {
      navigation.navigate('Login' as never);
    }
  };

  const handleExploreTickets = () => {
    if (isAuthenticated) {
      navigation.navigate('Main' as never);
    } else {
      navigation.navigate('Login' as never);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#f5f7fa', '#c3cfe2']}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>Universal Parks</Text>
        </View>

        {/* Banner Section */}
        <View style={styles.banner}>
          {isAuthenticated ? (
            <View style={styles.welcomeContent}>
              <Text style={styles.welcomeTitle}>
                Welcome back, {user?.name || user?.given_name || 'Guest'}!
              </Text>
              <Text style={styles.welcomeSubtitle}>
                We're excited to have you here. Explore our amazing attractions and experiences.
              </Text>
              <View style={styles.welcomeActions}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleGetStarted}
                >
                  <Text style={styles.primaryButtonText}>Get Tickets</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => navigation.navigate('Main' as never)}
                >
                  <Text style={styles.secondaryButtonText}>My Profile</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.defaultContent}>
              <Text style={styles.defaultTitle}>Experience the Magic</Text>
              <Text style={styles.defaultSubtitle}>
                Discover unforgettable adventures at Universal Parks
              </Text>
              <View style={styles.defaultActions}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleGetStarted}
                >
                  <Text style={styles.primaryButtonText}>Sign In</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleExploreTickets}
                >
                  <Text style={styles.secondaryButtonText}>Explore Tickets</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Features Section */}
        <View style={styles.features}>
          <Text style={styles.featuresTitle}>Why Choose Universal Parks?</Text>
          
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🎢</Text>
            <Text style={styles.featureTitle}>Thrilling Rides</Text>
            <Text style={styles.featureDescription}>
              Experience world-class attractions and heart-pounding adventures
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🎭</Text>
            <Text style={styles.featureTitle}>Live Entertainment</Text>
            <Text style={styles.featureDescription}>
              Enjoy spectacular shows and immersive experiences
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🍔</Text>
            <Text style={styles.featureTitle}>Amazing Food</Text>
            <Text style={styles.featureDescription}>
              Savor delicious cuisine from around the world
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2025 Universal Parks & Resorts. All rights reserved.
          </Text>
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    minHeight: height,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c3002f',
  },
  banner: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    alignItems: 'center',
  },
  welcomeContent: {
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  welcomeActions: {
    flexDirection: 'row',
    gap: 15,
  },
  defaultContent: {
    alignItems: 'center',
  },
  defaultTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  defaultSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  defaultActions: {
    flexDirection: 'row',
    gap: 15,
  },
  primaryButton: {
    backgroundColor: '#c3002f',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#c3002f',
    minWidth: 120,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#c3002f',
    fontSize: 16,
    fontWeight: 'bold',
  },
  features: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  featuresTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  featureCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  featureIcon: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default LandingScreen; 