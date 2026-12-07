import '../../global.css';

import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="h1 text-center text-brand-purple">Lingua</Text>

      <Link href="/onboarding" asChild>
        <Pressable className="mt-8 rounded-full bg-brand-purple px-8 py-4">
          <Text className="h4 text-white">
            Open onboarding
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
