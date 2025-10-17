import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ImageBackground, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  LayoutAnimation, 
  Platform, 
  UIManager 
} from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const Home: React.FC = () => {

  const [quantity, setQuantity] = useState(1);
  const [showMore, setShowMore] = useState(false);

  const pricePerTicket = 1000;
  const totalPrice = quantity * pricePerTicket;

  const recommendations = [
    {
      id: '1',
      title: 'Private Trip',
      subtitle: 'Complimentary pick-up service',
      price: '$1,200',
      rating: '4.9',
      image: require('../../../assets/aset5.jpeg'),
    },
    {
      id: '2',
      title: 'Island Full Tour',
      subtitle: 'Full day island adventure',
      price: '$800',
      rating: '4.8',
      image: require('../../../assets/aset4.webp'),
    },
    {
      id: '3',
      title: 'Hidden Beach Adventure',
      subtitle: 'Secluded paradise experience',
      price: '$350',
      rating: '4.7',
      image: require('../../../assets/aset3.jpg'),
    },
    {
      id: '4',
      title: 'Padar Island Sunrise Hike',
      subtitle: 'Best viewpoint for sunrise',
      price: '$400',
      rating: '4.6',
      image: require('../../../assets/aset2.jpeg'),
    },
  ];

  const toggleShowMore = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowMore(!showMore);
  };
  

  return (
    <View style={styles.container}>
      
      <ImageBackground
        source={require('../../../assets/aset1.jpeg')}
        style={styles.headerImage}
        resizeMode="cover"
      >
        <View style={styles.headerTop}>
          <Text style={styles.back}>←</Text>
          <View style={styles.tempBadge}>
            <Text style={styles.tempText}>☀️ 24°C</Text>
          </View>
        </View>

        <View style={styles.headerContent}>
          <View style={styles.ratingBox}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.ratingText}>4.8</Text>
          </View>

          <Text style={styles.title}>Gunung Gede</Text>
          <Text style={styles.shortDesc}>
            Breathtaking sunsets, Gunung Gede is calling!
          </Text>
        </View>
      </ImageBackground>


      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 120 }}>

        <Text style={styles.sectionCountry}>🇮🇩 Indonesia</Text>
        <Text style={styles.sectionTitle}>Discover the Beauty of Gunung Gede</Text>

        <View style={styles.reviewCard}>
          <Text style={styles.reviewBy}>By Rifiq starboy</Text>
          <Text style={styles.reviewText}>
            Wow amazing yahh, best experience in my life very very worth it i like it!
          </Text>

          <TouchableOpacity style={styles.viewAll} onPress={toggleShowMore}>
            <Text style={styles.viewAllText}>
              {showMore ? 'Hide' : 'View All'}
            </Text>
          </TouchableOpacity>
        </View>

        {showMore && (
          <View style={styles.extraDiscover}>
            <Text style={styles.extraDiscoverText}>• Explore more hidden beaches</Text>
            <Text style={styles.extraDiscoverText}>• Join island hopping trips</Text>
            <Text style={styles.extraDiscoverText}>• Enjoy diving with manta rays</Text>
          </View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 22 }]}>Recommendation in Indonesia</Text>

        {recommendations.map((rec) => (
          <View key={rec.id} style={styles.recCard}>
            <Image source={rec.image} style={styles.recImage} />

            <View style={styles.recBody}>
              <Text style={styles.recTitle}>{rec.title}</Text>
              <Text style={styles.recSubtitle}>{rec.subtitle}</Text>

              <View style={styles.recFooter}>
                <Text style={styles.recPrice}>{rec.price}</Text>
                <Text style={styles.recRating}>★ {rec.rating}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

        
      <View style={styles.footerContainer}>
  <View style={styles.footerRow}>
    <View style={styles.counterBox}>
      <TouchableOpacity
        style={styles.counterBtn}
        onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}
      >
        <Text style={styles.counterBtnText}>−</Text>
      </TouchableOpacity>

      <Text style={styles.counterValue}>{quantity}</Text>

      <TouchableOpacity
        style={styles.counterBtn}
        onPress={() => setQuantity((prev) => prev + 1)}
      >
        <Text style={styles.counterBtnText}>+</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.priceBox}>
      <Text style={styles.priceLabel}>Total Amount</Text>
      <Text style={styles.priceValue}>$ {totalPrice.toLocaleString('id-ID')}</Text>
    </View>
  </View>

  <TouchableOpacity style={styles.bookButton}>
    <Text style={styles.bookButtonText}>Book Now</Text>
  </TouchableOpacity>
</View>
</View>


  );
};

export default Home;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  headerImage: {
    height: 320,
    justifyContent: 'flex-end',
  },
  headerTop: {
    position: 'absolute',
    top: 44,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  back: {
    color: '#fff',
    fontSize: 22,
  },
  tempBadge: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tempText: {
    color: '#fff',
  },
  headerContent: {
    padding: 18,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFB300',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  star: {
    color: '#fff',
    marginRight: 6,
  },
  ratingText: {
    color: '#fff',
    fontWeight: '700',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  shortDesc: {
    color: '#eee',
    marginTop: 6,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  sectionCountry: {
    fontSize: 14,
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
  reviewCard: {
    backgroundColor: '#fff',
    padding: 12,
    marginTop: 12,
    borderRadius: 12,
    elevation: 2,
  },
  reviewBy: {
    fontWeight: '700',
    marginBottom: 6,
  },
  reviewText: {
    color: '#444',
  },
  viewAll: {
    alignSelf: 'flex-start',
    marginTop: 10,
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  viewAllText: {
    color: '#333',
    fontWeight: '600',
  },
  extraDiscover: {
    marginTop: 10,
    backgroundColor: '#F7F7F7',
    borderRadius: 10,
    padding: 10,
  },
  extraDiscoverText: {
    color: '#444',
    marginBottom: 6,
  },
  recCard: {
  flexDirection: 'row',
  backgroundColor: '#131E2E',
  borderRadius: 12,
  marginTop: 14,
  overflow: 'hidden',
  elevation: 3,
},
recTitle: {
  color: '#fff',
  fontWeight: '700',
  fontSize: 15,
},
recSubtitle: {
  color: '#ccc',
  marginTop: 6,
},
recPrice: {
  color: '#FF7043',
  fontWeight: '700',
},
recRating: {
  color: '#FFB300',
  fontWeight: '700',
},

  recImage: {
    width: 110,
    height: 110,
  },
  recBody: {
    flex: 1,
    padding: 10,
  },
  recFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  footerContainer: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'rgba(0,0,0,0.50)',
  paddingHorizontal: 20,
  paddingTop: 12,
  paddingBottom: 18,
  alignItems: 'center',
  gap: 12,
},

footerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
},

counterBox: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#1E2D44',
  borderRadius: 30,
  paddingHorizontal: 10,
  paddingVertical: 6,
  width: 110,
  justifyContent: 'space-between',
},

counterBtn: {
  backgroundColor: '#FF7043',
  width: 30,
  height: 30,
  borderRadius: 15,
  justifyContent: 'center',
  alignItems: 'center',
},

counterBtnText: {
  color: '#fff',
  fontSize: 20,
  fontWeight: 'bold',
},

counterValue: {
  color: '#fff',
  fontSize: 18,
  fontWeight: '700',
},

priceBox: {
  alignItems: 'flex-end',
},

priceLabel: {
  color: '#ddd',
  fontSize: 13,
},

priceValue: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
},

bookButton: {
  backgroundColor: '#FF7043',
  paddingVertical: 14,
  paddingHorizontal: 80,
  borderRadius: 30,
  alignSelf: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.25,
  shadowRadius: 6,
  elevation: 10,
},

bookButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: '700',
},


});
