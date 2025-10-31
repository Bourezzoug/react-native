import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native'
import React, { useState } from 'react'
import Header from '../components/header'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import SelectDropdown from 'react-native-select-dropdown'
import axios from 'axios'; 

const ContactScreen = () => {
  const [nom,setNom] = useState("");
  const [prenom,setPrenom] = useState("");
  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");
  const [subject,setSubject] = useState("");
  const [message,setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false); 
  const [errorMessage, setErrorMessage] = useState(null); 
  const emojisWithIcons = [
    {title: 'Demande de devis'},
    {title: 'Rect. des données personnelles'},
    {title: 'Désabonnement'},
    {title: 'Autre'},
  ];
  const apiKey = process.env.EXPO_PUBLIC_API_URL;

  const instance = axios.create({
    baseURL: 'https://linformation.ma/api', 
    headers: {
      'x-api-key': apiKey // Replace with your actual API key
    }
  });

  const handleSubmit = async () => {
    setIsLoading(true);
    setErrorMessage(null); 
    try {
      const response = await instance.post('/contact', {
        nom,
        prenom,
        telephone: phone, 
        email,
        subject,
        message,
      });
      if (response.data.type === 'success') {
        alert(response.data.message);
        setNom('');
        setPrenom('');
        setPhone('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setErrorMessage(response.data.message || 'Something went wrong!');
      }
    } catch (error) {
      setErrorMessage('There\s an error. Please try again later.');
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <View className="flex-1">
      <Header />
      <ScrollView className="bg-white ">
        <View>
          <Text className="text-2xl font-semibold text-center mt-3">Contactez-nous</Text>
        </View>
        <View className="mx-auto p-6 ">
          <View className="my-4">
            <Text className="mb-1 text-base">
                Nom
                <Text className="text-[#f00]"> *</Text>
              </Text>
              <TextInput className="border p-2 rounded-lg" style={{ width:wp(80) }} onChangeText={(nom) => setNom(nom)} />
          </View>
          <View className="my-4">
            <Text className=" mb-1 text-base">
                Prénom
                <Text className="text-[#f00]"> *</Text>
              </Text>
              <TextInput className="border p-2 rounded-lg" style={{ width:wp(80) }} onChangeText={(prenom) => setPrenom(prenom)} />
          </View>
          <View className="my-4">
            <Text className=" mb-1 text-base">
              Téléphone
                <Text className="text-[#f00]"> *</Text>
              </Text>
              <TextInput className="border p-2 rounded-lg" style={{ width:wp(80) }} onChangeText={(phone) => setPhone(phone)} />
          </View>
          <View className="my-4">
            <Text className=" mb-1 text-base">
              Email
                <Text className="text-[#f00]"> *</Text>
              </Text>
              <TextInput className="border p-2 rounded-lg" style={{ width:wp(80) }} onChangeText={(email) => setEmail(email)} />
          </View>
          <View className="my-4">
            <Text className=" mb-1 text-base">
            Votre Demande
                <Text className="text-[#f00]"> *</Text>
              </Text>
              <SelectDropdown
                data={emojisWithIcons}
                onSelect={(selectedItem, index) => {
                  setSubject(selectedItem['title'])
                  console.log(selectedItem, index);
                }}
                renderButton={(selectedItem, isOpened) => {
                  return (
                    <View style={styles.dropdownButtonStyle}>
                      <Text style={styles.dropdownButtonTxtStyle}>
                        {(selectedItem && selectedItem.title) || 'Choisissez votre demande'}
                      </Text>
                    </View>
                  );
                }}
                renderItem={(item, index, isSelected) => {
                  return (
                    <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
                      <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
                    </View>
                  );
                }}
                showsVerticalScrollIndicator={false}
                dropdownStyle={styles.dropdownMenuStyle}
              />
          </View>
          <View className="my-4">
            <Text className=" mb-1 text-base">
              Message
                <Text className="text-[#f00]"> *</Text>
              </Text>
              <TextInput className="border px-2 rounded-lg" multiline={true}
    numberOfLines={10}
    style={{ height:hp(20), textAlignVertical: 'top',}} onChangeText={(message) => setMessage(message)}  />
          </View>
          <Pressable  
            className=" bg-[#ac0000] my-4 self-start  rounded-lg" 
            onPress={handleSubmit} 
            disabled={isLoading} 
          >
            <Text className="py-2 px-3.5 text-white text-lg">
              {isLoading ? 'Envoyer...' : 'Envoyer'} 
            </Text>
          </Pressable>

          {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>} 
        </View>
      </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  dropdownButtonStyle: {
    width: wp(80),
    height: hp(5),
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    borderWidth:'1px'
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 18,

    color: '#151E26',
  },
  dropdownButtonArrowStyle: {
    fontSize: 28,
  },
  dropdownButtonIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: '#E9ECEF',
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: '#151E26',
  },
  dropdownItemIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },
  errorMessage: {
    color: 'red',
    marginTop: 10
  }
});

export default ContactScreen