import { StyleSheet } from 'react-native';

// Uniwind has no utility for layout direction; the math box is LTR in both languages.
export const ltrStyle = StyleSheet.create({ ltr: { direction: 'ltr' } }).ltr;
