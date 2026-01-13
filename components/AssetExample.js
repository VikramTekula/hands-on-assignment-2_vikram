import * as React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function AssetExample() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* The code below will display my BioSketch @ UC, and it's amazing!!!!! */}

      <View style={styles.card}>
        <Image
          source={require('../assets/vikram_profile.jpg')}
          style={styles.image}
        />

        <Text style={styles.title}>
          WELCOME TO THE UNIVERSITY of the CUMBERLANDS{"\n"}
          Course ID: MSCS 533
        </Text>

        <Text style={styles.bio}>
          My name is Vikram, and I am currently pursuing a graduate degree in
          Software Engineering at the University of the Cumberlands. I am
          interested in full-stack development, cloud-based systems, and
          applying engineering best practices to solve real-world problems
          through technology.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f4f4f4',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
  },
  image: {
    width: 140,
    height: 140,
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e60026',
    textAlign: 'center',
    marginBottom: 12,
  },
  bio: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    color: '#333333',
  },
});
