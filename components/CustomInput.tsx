import { CustomInputProps } from '@/type'
import cn from 'classnames'
import React, { useState } from 'react'
import { Text, TextInput, View } from 'react-native'

export const CustomInput = ({
  placeholder = 'Enter Text',
  value,
  onChangeText,
  label,
  secureTextEntry = false,
  keyboardType = 'default',
}: CustomInputProps) => {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <View className="w-full">
      {label && <Text className="label mb-1">{label}</Text>}

      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        placeholderTextColor="#888"
        className={cn(
          'input border rounded-xl px-4 py-3',
          isFocused ? 'border-primary' : 'border-gray-300'
        )}
      />
    </View>
  )
}


