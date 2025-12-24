import { images } from '@/constants'
import { Slot } from 'expo-router'
import React from 'react'
import {
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native'
const { height } = Dimensions.get('window')

export default function _layout() {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height }} className="relative">

          {/* Background */}
          <ImageBackground
            source={images.loginGraphic}
            className="absolute w-full h-full"
            resizeMode="cover"
          />

          {/* Logo */}
          <View className="absolute bottom-56 w-full items-center z-10">
            <ImageBackground
              source={images.logo}
              className="w-40 h-40"
              resizeMode="contain"
            />
          </View>

         

        </View>
        <Slot/>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
``
