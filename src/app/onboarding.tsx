import '../global.css';

import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { images } from '@/constants/images';

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 bg-background px-6 pb-8 pt-12">
          <View className="flex-row items-center justify-center gap-3">
            <Image
              source={images.mascotLogo}
              contentFit="contain"
              className="h-16 w-16"
              accessibilityLabel="Lingua mascot logo"
            />
            <Text className="h1 text-text-primary">lingua</Text>
          </View>

          <View className="mt-14">
            <Text className="h1 text-text-primary">
              Your AI language
              {'\n'}
              <Text className="text-brand-purple">teacher</Text>.
            </Text>
            <Text className="mt-4 text-body-large text-text-secondary">
              Real conversations, personalized
              {'\n'}lessons, anytime, anywhere.
            </Text>
          </View>

          <View className="relative mt-5 h-[410px] w-full items-center justify-end">
            <View className="absolute left-1 top-8 -rotate-6 rounded-3xl bg-speech-blue px-5 py-3">
              <Text className="font-poppins-medium text-[22px] text-text-primary">Hello!</Text>
            </View>
            <View className="absolute right-1 top-0 rotate-6 rounded-3xl bg-speech-lavender px-5 py-3">
              <Text className="font-poppins-semibold text-[22px] text-brand-purple">
                {'\u00a1Hola!'}
              </Text>
            </View>
            <View className="absolute right-0 top-32 -rotate-6 rounded-3xl bg-speech-peach px-5 py-3">
              <Text className="font-poppins-medium text-[22px] text-speech-coral">
                {'\u4f60\u597d!'}
              </Text>
            </View>
            <Image
              source={images.mascotWelcome}
              contentFit="contain"
              className="h-[360px] w-full"
              accessibilityLabel="Lingua mascot waving"
            />
          </View>

          <Link href="/sign-up" asChild>
            <Pressable className="mt-12 min-h-14 w-full flex-row items-center justify-center rounded-3xl bg-brand-purple px-8 py-4">
              <Text className="h4 text-white">Get Started</Text>
              <Text className="absolute right-8 text-[40px] font-light leading-8 text-white">
                {'\u203a'}
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
