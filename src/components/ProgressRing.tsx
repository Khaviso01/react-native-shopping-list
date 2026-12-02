import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, fonts } from '../theme';

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
}