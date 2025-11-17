import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../config/api';

export default function PaymentScreen({ route, navigation }) {
  const { service, amount } = route.params;
  const [loading, setLoading] = useState(true);
  const [paymentHTML, setPaymentHTML] = useState('');
  const [razorpayKey, setRazorpayKey] = useState('');

  useEffect(() => {
    initializePayment();
  }, []);

  const initializePayment = async () => {
    try {
      // Get Razorpay key
      const keyResponse = await fetch(`${API_URL}/payment/key`);
      const keyData = await keyResponse.json();

      if (!keyData.success) {
        Alert.alert('Error', 'Failed to initialize payment');
        return;
      }

      setRazorpayKey(keyData.key);

      // Create order
      const token = await AsyncStorage.getItem('userToken');
      const orderResponse = await fetch(`${API_URL}/payment/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: amount,
          serviceId: service.id,
          serviceName: service.name,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        Alert.alert('Error', orderData.message || 'Failed to create order');
        return;
      }

      // Generate HTML for Razorpay checkout
      const html = generatePaymentHTML(
        keyData.key,
        orderData.data.orderId,
        amount,
        service.name
      );

      setPaymentHTML(html);
      setLoading(false);
    } catch (error) {
      console.error('Payment initialization error:', error);
      Alert.alert('Error', 'Failed to initialize payment');
      setLoading(false);
    }
  };

  const generatePaymentHTML = (key, orderId, amount, serviceName) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
            background: #f5f5f5;
          }
          .container {
            background: white;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }
          .header {
            text-align: center;
            margin-bottom: 24px;
          }
          h2 {
            color: #1f2937;
            margin-bottom: 8px;
          }
          .amount {
            font-size: 32px;
            font-weight: bold;
            color: #4F46E5;
            margin: 16px 0;
          }
          .service-name {
            color: #6b7280;
            font-size: 16px;
          }
          .pay-button {
            background: #4F46E5;
            color: white;
            border: none;
            padding: 16px 32px;
            font-size: 18px;
            border-radius: 8px;
            cursor: pointer;
            width: 100%;
            font-weight: 600;
            margin-top: 24px;
          }
          .pay-button:active {
            background: #4338CA;
          }
          .info {
            margin-top: 20px;
            padding: 12px;
            background: #f3f4f6;
            border-radius: 8px;
            font-size: 14px;
            color: #6b7280;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Complete Payment</h2>
            <p class="service-name">${serviceName}</p>
            <div class="amount">₹${amount}</div>
          </div>

          <button class="pay-button" onclick="startPayment()">
            Pay Now
          </button>

          <div class="info">
            🔒 Secure payment powered by Razorpay
          </div>
        </div>

        <script>
          function startPayment() {
            var options = {
              key: "${key}",
              amount: ${amount * 100},
              currency: "INR",
              name: "bussinessarch",
              description: "${serviceName}",
              order_id: "${orderId}",
              handler: function (response) {
                window.ReactNativeWebView.postMessage(JSON.stringify({
                  type: 'success',
                  data: response
                }));
              },
              modal: {
                ondismiss: function() {
                  window.ReactNativeWebView.postMessage(JSON.stringify({
                    type: 'dismissed'
                  }));
                }
              },
              theme: {
                color: "#4F46E5"
              }
            };

            var rzp = new Razorpay(options);

            rzp.on('payment.failed', function (response) {
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'failed',
                data: response
              }));
            });

            rzp.open();
          }

          // Auto-open payment on load
          window.onload = function() {
            setTimeout(startPayment, 1000);
          };
        </script>
      </body>
      </html>
    `;
  };

  const handleWebViewMessage = async (event) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);

      if (message.type === 'success') {
        // Verify payment on backend
        const token = await AsyncStorage.getItem('userToken');
        const verifyResponse = await fetch(`${API_URL}/payment/verify`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            razorpay_order_id: message.data.razorpay_order_id,
            razorpay_payment_id: message.data.razorpay_payment_id,
            razorpay_signature: message.data.razorpay_signature,
          }),
        });

        const verifyData = await verifyResponse.json();

        if (verifyData.success) {
          Alert.alert(
            'Payment Successful!',
            'Your order has been placed successfully.',
            [
              {
                text: 'OK',
                onPress: () => navigation.navigate('My Services'),
              },
            ]
          );
        } else {
          Alert.alert('Error', 'Payment verification failed');
        }
      } else if (message.type === 'failed') {
        Alert.alert('Payment Failed', 'Your payment could not be processed.');
      } else if (message.type === 'dismissed') {
        Alert.alert(
          'Payment Cancelled',
          'You cancelled the payment.',
          [
            {
              text: 'Try Again',
              onPress: () => initializePayment(),
            },
            {
              text: 'Go Back',
              onPress: () => navigation.goBack(),
              style: 'cancel',
            },
          ]
        );
      }
    } catch (error) {
      console.error('Payment message handling error:', error);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.loadingText}>Initializing payment...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 24 }} />
      </View>

      <WebView
        source={{ html: paymentHTML }}
        onMessage={handleWebViewMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4F46E5" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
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
});
