import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, TextInput, View } from 'react-native';

type VerificationModalProps = {
  visible: boolean;
  email: string;
  onClose: () => void;
  onVerify: (code: string) => Promise<void>;
  errorMessage?: string | null;
};

export function VerificationModal({ visible, email, onClose, onVerify, errorMessage }: VerificationModalProps) {
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    if (visible) {
      setCode('');
      setIsSubmitting(false);
    }
  }, [visible]);

  const handleCodeChange = async (value: string) => {
    const nextCode = value.replace(/[^0-9]/g, '').slice(0, 6);
    setCode(nextCode);
    if (nextCode.length === 6 && !isSubmitting) {
      setIsSubmitting(true);
      await onVerify(nextCode);
      setIsSubmitting(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(13, 19, 43, 0.35)' }}>
        <View className="rounded-t-[32px] bg-white px-6 pb-10 pt-7">
          <View className="mb-5 h-1.5 w-12 self-center rounded-full bg-dot-muted" />
          <Pressable onPress={onClose} className="absolute right-6 top-6 h-10 w-10 items-center justify-center">
            <Text className="font-poppins text-2xl text-text-secondary">×</Text>
          </Pressable>
          <Text className="h2 text-center text-text-primary">Check your email</Text>
          <Text className="mt-3 text-center text-body-medium text-text-secondary">
            We sent a verification code to{`\n`}
            <Text className="font-poppins-semibold text-text-primary">{email || 'your email address'}</Text>
          </Text>
          <TextInput
            value={code}
            onChangeText={handleCodeChange}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus
            textContentType="oneTimeCode"
            className="mt-7 h-16 rounded-2xl border border-border bg-surface text-center font-poppins-semibold text-2xl tracking-[12px] text-text-primary"
            accessibilityLabel="Six digit verification code"
          />
          <Text className="mt-4 text-center text-body-small text-text-secondary">Enter the 6-digit code to continue</Text>
          {errorMessage ? <Text className="mt-3 text-center text-body-small text-red-500">{errorMessage}</Text> : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
