import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_URL, ENDPOINTS } from '../config/api';

export default function HomeScreen({ navigation }) {
  const [expandedCategories, setExpandedCategories] = useState({});
  const [servicesData, setServicesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/services`);
      const data = await response.json();

      if (data.success) {
        // Group services by category
        const groupedServices = groupServicesByCategory(data.data);
        setServicesData(groupedServices);
      } else {
        Alert.alert('Error', 'Failed to fetch services');
      }
      setLoading(false);
    } catch (error) {
      console.error('Fetch services error:', error);
      Alert.alert('Error', 'Could not connect to server');
      setLoading(false);
    }
  };

  const groupServicesByCategory = (services) => {
    const categoryMap = {};

    services.forEach((service) => {
      const categoryId = service.categoryId;
      const categoryName = service.categoryName;

      if (!categoryMap[categoryId]) {
        categoryMap[categoryId] = {
          id: categoryId,
          category: categoryName,
          services: [],
        };
      }

      categoryMap[categoryId].services.push({
        id: service.id,
        name: service.name,
        shortName: service.shortName,
        icon: service.icon,
        price: service.price,
        description: service.description,
        benefits: service.benefits || [],
        documentsRequired: service.documentsRequired || [],
      });
    });

    return Object.values(categoryMap);
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const handleServicePress = (service) => {
    navigation.navigate('ServiceDetail', { service });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="menu" size={28} color="#4F46E5" />
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>bussinessarch</Text>
            <Text style={styles.tagline}>Your Business Solutions Partner</Text>
          </View>
          <View style={styles.notificationContainer}>
            <Ionicons name="notifications-outline" size={28} color="#4F46E5" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>0</Text>
            </View>
          </View>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.loadingText}>Loading services...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#4F46E5" />
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>bussinessarch</Text>
          <Text style={styles.tagline}>Your Business Solutions Partner</Text>
        </View>
        <View style={styles.notificationContainer}>
          <Ionicons name="notifications-outline" size={28} color="#4F46E5" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>0</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {servicesData.map((category) => (
          <View key={category.id} style={styles.categoryContainer}>
            <TouchableOpacity
              style={styles.categoryHeader}
              onPress={() => toggleCategory(category.id)}
            >
              <Text style={styles.categoryTitle}>{category.category}</Text>
              <Ionicons
                name={
                  expandedCategories[category.id]
                    ? 'chevron-up'
                    : 'chevron-down'
                }
                size={24}
                color="#1F2937"
              />
            </TouchableOpacity>

            {expandedCategories[category.id] && (
              <View style={styles.servicesGrid}>
                {category.services.map((service) => (
                  <TouchableOpacity
                    key={service.id}
                    style={styles.serviceCard}
                    onPress={() => handleServicePress(service)}
                  >
                    <View style={styles.iconContainer}>
                      <Text style={styles.serviceIcon}>{service.icon}</Text>
                    </View>
                    <Text style={styles.serviceName}>{service.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  tagline: {
    fontSize: 10,
    color: '#6B7280',
  },
  notificationContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  categoryContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
  serviceCard: {
    width: '30%',
    margin: '1.66%',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceIcon: {
    fontSize: 24,
  },
  serviceName: {
    fontSize: 12,
    textAlign: 'center',
    color: '#1F2937',
  },
});
