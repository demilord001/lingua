import { Image } from 'expo-image';
import { useSignIn, useSignUp, useSSO } from '@clerk/expo';
import { Link, router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VerificationModal } from '@/components/verification-modal';
import { images } from '@/constants/images';

type AuthMode = 'sign-up' | 'sign-in';

type AuthScreenProps = {
  mode: AuthMode;
};

const socialOptions = [
  { label: 'Continue with Google', provider: 'google' },
  { label: 'Continue with Facebook', provider: 'facebook' },
  { label: 'Continue with Apple', provider: 'apple' },
] as const;

function SocialLogo({ provider }: { provider: (typeof socialOptions)[number]['provider'] }) {
  if (provider === 'google') {
    return (
      <View className="relative h-7 w-7 rounded-full border-[4px] border-[#4285F4]">
        <View className="absolute -left-1 -top-1 h-3.5 w-3.5 rounded-tl-full border-l-[4px] border-t-[4px] border-[#EA4335]" />
        <View className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-tr-full border-r-[4px] border-t-[4px] border-[#FBBC05]" />
        <View className="absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-bl-full border-b-[4px] border-l-[4px] border-[#34A853]" />
        <View className="absolute right-[-4px] top-[9px] h-1 w-3 bg-[#4285F4]" />
      </View>
    );
  }

  if (provider === 'facebook') {
    return (
      <View className="h-7 w-7 items-center justify-end rounded-full bg-[#1877F2]">
        <Text className="font-poppins-bold text-[25px] leading-7 text-white">f</Text>
      </View>
    );
  }

  return (
    <SymbolView
      name={{ ios: 'apple.logo' }}
      size={28}
      tintColor="#0D132B"
      fallback={<Text className="font-poppins text-[28px] leading-7 text-text-primary">●</Text>}
    />
  );
}

export function AuthScreen({ mode }: AuthScreenProps) {
  const isSignUp = mode === 'sign-up';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [verificationVisible, setVerificationVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const { startSSOFlow } = useSSO();

  const getErrorMessage = (error: unknown) => {
    if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
      return error.message;
    }
    return 'Something went wrong. Please try again.';
  };

  const handleSubmit = async () => {
    setErrorMessage(null);

    try {
      if (isSignUp) {
        const { error } = await signUp.password({ emailAddress: email.trim(), password });
        if (error) throw error;

        const { error: verificationError } = await signUp.verifications.sendEmailCode();
        if (verificationError) throw verificationError;
        setVerificationVisible(true);
        return;
      }

      const { error } = await signIn.password({ emailAddress: email.trim(), password });
      if (error) throw error;
      router.replace('/');
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  const handleVerification = async (code: string) => {
    setErrorMessage(null);
    try {
      const { error } = await signUp.verifications.verifyEmailCode({ code });
      if (error) throw error;

      const { error: finalizeError } = await signUp.finalize();
      if (finalizeError) throw finalizeError;
      setVerificationVisible(false);
      router.replace('/');
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  const handleSocialAuth = async (provider: (typeof socialOptions)[number]['provider']) => {
    setErrorMessage(null);
    try {
      const strategy = `oauth_${provider}` as 'oauth_google' | 'oauth_facebook' | 'oauth_apple';
      const { createdSessionId, setActive } = await startSSOFlow({ strategy });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace('/');
      }
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="flex-1 bg-background px-11 pb-8 pt-5">
          <Pressable onPress={() => router.back()} className="h-11 w-11 items-start justify-center" accessibilityLabel="Go back">
            <Text className="font-poppins text-[40px] leading-10 text-text-primary">‹</Text>
          </Pressable>

          <Text className="mt-5 h1 text-text-primary">{isSignUp ? 'Create your account' : 'Welcome back'}</Text>
          <Text className="mt-4 text-body-large text-text-secondary">
            {isSignUp ? 'Start your language journey today ' : 'Continue your language journey '}
            <Text className="text-[22px] text-streak">✦</Text>
          </Text>

          <View className="relative mt-5 h-[190px] w-full items-center justify-end overflow-visible">
            <Text className="absolute left-2 top-10 text-[25px] text-streak">✦</Text>
            <Text className="absolute right-8 top-16 text-[25px] text-brand-blue">✦</Text>
            <Text className="absolute bottom-12 right-10 text-[23px] text-warning">✦</Text>
            <Image source={images.mascotAuth} contentFit="contain" className="h-[205px] w-[280px]" accessibilityLabel="Lingua fox mascot" />
          </View>

          <View className="mt-1 h-[96px] rounded-[20px] border border-border bg-white px-6 py-3">
            <Text className="text-body-small text-text-secondary">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              editable
              placeholder="alex@gmail.com"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              underlineColorAndroid="transparent"
              className="mt-1 flex-1 p-0 font-poppins text-[17px] leading-6 text-text-primary"
              accessibilityLabel="Email address"
            />
          </View>

          <View className="mt-4 h-[91px] rounded-[20px] border border-border bg-white px-6 py-3">
            <Text className="text-body-small text-text-secondary">Password</Text>
            <View className="mt-1 flex-1 flex-row items-center">
              <TextInput
                value={password}
                onChangeText={setPassword}
                editable
                placeholder="••••••••••"
                placeholderTextColor="#6B7280"
                secureTextEntry={!showPassword}
                autoComplete="password"
                underlineColorAndroid="transparent"
                className="flex-1 p-0 font-poppins text-[17px] leading-6 text-text-primary"
                accessibilityLabel="Password"
              />
              <Pressable onPress={() => setShowPassword((current) => !current)} className="ml-3 h-9 w-9 items-center justify-center" accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}>
                <View className="h-5 w-8 items-center justify-center rounded-[50%] border-2 border-[#7B84A0]">
                  <View className="h-2.5 w-2.5 rounded-full border-2 border-[#7B84A0]" />
                </View>
              </Pressable>
            </View>
          </View>

          {errorMessage && !verificationVisible ? <Text className="mt-4 text-center text-body-small text-red-500">{errorMessage}</Text> : null}

          <Pressable onPress={handleSubmit} className="mt-5 h-[68px] items-center justify-center rounded-[19px] bg-brand-purple px-6">
            <Text className="font-poppins-semibold text-[21px] text-white">{isSignUp ? 'Sign Up' : 'Sign In'}</Text>
          </Pressable>

          <View className="my-7 flex-row items-center">
            <View className="h-px flex-1 bg-border" />
            <Text className="mx-4 text-body-large text-text-secondary">or continue with</Text>
            <View className="h-px flex-1 bg-border" />
          </View>

          <View className="gap-3">
            {socialOptions.map((option) => (
              <Pressable key={option.label} onPress={() => handleSocialAuth(option.provider)} className="h-[56px] flex-row items-center rounded-[18px] border border-border bg-white px-8">
                <View className="w-9 items-center justify-center">
                  <SocialLogo provider={option.provider} />
                </View>
                <Text className="ml-4 font-poppins text-[15px] text-text-primary">{option.label}</Text>
              </Pressable>
            ))}
          </View>

          <View className="mt-auto pt-12">
            <Text className="text-center text-body-large text-text-secondary">
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-poppins-medium text-brand-purple">
                {isSignUp ? 'Log in' : 'Sign up'}
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
      <View nativeID="clerk-captcha" />
      <VerificationModal visible={verificationVisible} email={email} onClose={() => setVerificationVisible(false)} onVerify={handleVerification} errorMessage={errorMessage} />
    </SafeAreaView>
  );
}
