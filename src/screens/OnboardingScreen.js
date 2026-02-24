import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
const QUESTIONS = [
  {
    id: 'Age',
    question: 'How old are you?',
    description: 'Your routine will be tailored to your stage in life',
    options: [
      { label: 'Under 18', description: '' },
      { label: '18-25', description: '' },
      { label: '26-35', description: '' },
      { label: '36-45', description: '' },
      { label: '46-55', description: '' },
      { label: '55+', description: '' },
    ],
  },
  {
    id: 'Improvement',
    question: 'What part of your life do you want to improve?',
    description: '',
    options: [
      { label: '💸 Career and Personal Growth', description: '' },
      { label: '🧘‍♀️ Health and Peace of Mind', description: '' },
      { label: '🎯 Focus and Productivity', description: '' },
    ],
  },
  {
    id: 'Identity',
    question: 'Who are you becoming?',
    description: 'Every thought creates energy. Every emotion shapes your vibration. Which version of yourself are you ready to step into?',
    options: [
      {
        label: '🕊️ The Awakening Seeker',
        description: 'I want clarity & reconnection.',
      },
      {
        label: '🔥 The Focused Achiever',
        description: 'I want direction & mental discipline.',
      },
      {
        label: '💫 The Calm Creator',
        description: 'I want inner peace & flow.',
      },
      {
        label: '🌍 The Visionary',
        description: 'I want to manifest my biggest vision.',
      },
      {
        label: '❤️ The Grounded Self',
        description: 'I want balance, presence, & fulfillment.',
      },
    ],
  },
  {
    id: 'Blocker',
    question: 'What usually holds you back?',
    description: 'We all have patterns that block our growth. What slows you down most of the time?',
    options: [
      { label: '😰 Fear or self-doubt', description: '' },
      { label: '🎯 Distraction or lack of focus', description: '' },
      { label: '💭 Overthinking or stress', description: '' },
      { label: '⏳ Lack of structure or discipline', description: '' },
      { label: '💬 Limiting beliefs', description: '' },
    ],
  },
  {
    id: 'Goal',
    question: 'What do you want most right now?',
    description: '',
    options: [
      { label: 'Clarity', description: '' },
      { label: 'Confidence', description: '' },
      { label: 'Inner peace', description: '' },
      { label: 'Momentum', description: '' },
      { label: 'Balance', description: '' },
    ],
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = (currentIndex + 1) / QUESTIONS.length;

  const handleSelect = (option) => {
    const label = typeof option === 'string' ? option : option.label;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: label,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      navigation.navigate('Results', { answers });
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.progressContainer}>
        <View style={[styles.progressFill, { flex: progress }]} />
        <View style={{ flex: 1 - progress }} />
      </View>

      <Text style={styles.title}>{currentQuestion.question}</Text>
      {currentQuestion.description ? (
        <Text style={styles.description}>{currentQuestion.description}</Text>
      ) : null}

      {currentQuestion.options.map((option) => {
        const label = typeof option === 'string' ? option : option.label;
        const description = typeof option === 'string' ? null : option.description;
        const selected = answers[currentQuestion.id] === label;

        return (
          <TouchableOpacity
            key={label}
            onPress={() => handleSelect(option)}
            style={[styles.optionButton, selected && styles.optionSelected]}
          >
            <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
              {label}
            </Text>
            {description && <Text style={styles.optionDescription}>{description}</Text>}
          </TouchableOpacity>
        );
      })}

      <View style={styles.footer}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleNext}
          disabled={!answers[currentQuestion.id]}
          style={[
            styles.continueButton,
            !answers[currentQuestion.id] && { opacity: 0.5 },
          ]}
        >
          <Text style={styles.continueText}>
            {currentIndex === QUESTIONS.length - 1 ? 'Finish' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    padding: 20,
    paddingBottom: 30,
  },
  progressContainer: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2A2A3D',
    overflow: 'hidden',
    marginBottom: 30,
    marginTop: 50,
  },
  progressFill: {
    backgroundColor: '#8E6CFF',
  },
  title: {
    fontSize: 22,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: 'white',
    opacity: 0.5,
    marginBottom: 30,
  },
  optionButton: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#1C1C2E',
    marginBottom: 15,
  },
  optionSelected: {
    backgroundColor: '#5E3BEE',
  },
  optionText: {
    color: '#DDD',
    fontWeight: '500',
  },
  optionTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  optionDescription: {
    color: '#BBB',
    fontSize: 14,
    marginTop: 5,
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backText: {
    color: '#AAA',
  },
  continueButton: {
    backgroundColor: '#6C63FF',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  continueText: {
    color: 'white',
    fontWeight: '600',
  },
});