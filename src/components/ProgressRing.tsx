import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, fonts } from '../theme';

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
}

 // The yellow circle is rotated so it starts at the top.
  return (
    <View
      style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`${percent} percent of items purchased`}
      accessibilityValue={{ min: 0, max: 100, now: percent }}
    >
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={center} cy={center} r={radius} stroke={colors.chip} strokeWidth={strokeWidth} fill="none" />

        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={colors.accent}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={emptyPart}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>

      <Text style={{ fontFamily: fonts.extrabold, fontSize: 15, color: colors.ink }}>{percent}%</Text>
    </View>
  );
}
