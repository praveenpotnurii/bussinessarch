import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;
  const [activeTab, setActiveTab] = useState('details');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.serviceName}>{service.name.replace('...', '')}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Service starting from amount:</Text>
          <Text style={styles.price}>₹ {service.price}</Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'details' && styles.activeTab]}
            onPress={() => setActiveTab('details')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'details' && styles.activeTabText,
              ]}
            >
              Service Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'documents' && styles.activeTab]}
            onPress={() => setActiveTab('documents')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'documents' && styles.activeTabText,
              ]}
            >
              Document Required
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'details' ? (
          <View style={styles.detailsContainer}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{service.description}</Text>

            {service.benefits && (
              <>
                <Text style={styles.sectionTitle}>Benefits</Text>
                {service.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color="#10B981"
                      style={styles.benefitIcon}
                    />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        ) : (
          <View style={styles.detailsContainer}>
            <Text style={styles.sectionTitle}>Required Documents</Text>
            <View style={styles.benefitItem}>
              <Ionicons
                name="document-text"
                size={20}
                color="#4F46E5"
                style={styles.benefitIcon}
              />
              <Text style={styles.benefitText}>PAN Card</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons
                name="document-text"
                size={20}
                color="#4F46E5"
                style={styles.benefitIcon}
              />
              <Text style={styles.benefitText}>Aadhaar Card</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons
                name="document-text"
                size={20}
                color="#4F46E5"
                style={styles.benefitIcon}
              />
              <Text style={styles.benefitText}>Business Address Proof</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons
                name="document-text"
                size={20}
                color="#4F46E5"
                style={styles.benefitIcon}
              />
              <Text style={styles.benefitText}>Bank Account Details</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={() => navigation.navigate('Payment', {
            service: service,
            amount: service.price
          })}
        >
          <Text style={styles.applyButtonText}>Pay Now - ₹{service.price}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  serviceName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  priceContainer: {
    backgroundColor: '#D1FAE5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  priceLabel: {
    fontSize: 14,
    color: '#065F46',
    marginBottom: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#065F46',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'white',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    backgroundColor: '#DBEAFE',
    borderBottomColor: '#4F46E5',
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
  },
  activeTabText: {
    color: '#1F2937',
    fontWeight: '600',
  },
  detailsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  benefitIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  benefitText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  footer: {
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  applyButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
