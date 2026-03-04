import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';

import FeedScreen from './src/screens/FeedScreen';
import ClubsScreen from './src/screens/ClubsScreen';
import TrainingScreen from './src/screens/TrainingScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RecordOverlay from './src/components/RecordOverlay';
import { Colors } from './src/constants/theme';
import { TabType } from './src/types';

const TAB_ITEMS = [
  { id: 'feed' as TabType, icon: 'home-outline', iconActive: 'home', label: 'Feed' },
  { id: 'clubs' as TabType, icon: 'compass-outline', iconActive: 'compass', label: 'Vaal' },
  { id: 'spacer', icon: '', label: '' },
  { id: 'training' as TabType, icon: 'analytics-outline', iconActive: 'analytics', label: 'BI' },
  { id: 'profile' as TabType, icon: 'person-outline', iconActive: 'person', label: 'You' },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [isRecording, setIsRecording] = useState(false);
  const insets = useSafeAreaInsets();

  const handleTabChange = (tab: TabType) => {
    Haptics.selectionAsync();
    setActiveTab(tab);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'feed': return <FeedScreen />;
      case 'clubs': return <ClubsScreen />;
      case 'training': return <TrainingScreen />;
      case 'profile': return <ProfileScreen />;
      default: return <FeedScreen />;
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.brand}>
          <View style={styles.livePingContainer}>
            <View style={styles.livePingOuter} />
            <View style={styles.livePingInner} />
          </View>
          <View style={styles.logoContainer}>
            <Ionicons name="walk" size={16} color={Colors.white} />
            <Text style={styles.logoText}>RUN STUPID</Text>
          </View>
          <Text style={styles.logoTagline}>SOCIAL CLUB ESTD 2025</Text>
        </View>
        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() => Haptics.selectionAsync()}
        >
          <Ionicons name="search" size={22} color="rgba(255,255,255,0.6)" />
        </TouchableOpacity>
      </View>

      {/* Screen Content */}
      <View style={styles.screenContainer}>
        {renderScreen()}
      </View>

      {/* FAB - Record Button */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 90 }]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          setIsRecording(true);
        }}
        activeOpacity={0.85}
      >
        <View style={styles.fabGlow} />
        <Ionicons name="add" size={38} color={Colors.white} />
      </TouchableOpacity>

      {/* Bottom Tab Bar */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 8 }]}>
        {TAB_ITEMS.map((tab) => {
          if (tab.id === 'spacer') {
            return <View key="spacer" style={styles.tabSpacer} />;
          }
          const tabId = tab.id as TabType;
          const isActive = activeTab === tabId;
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tabItem}
              onPress={() => handleTabChange(tabId)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={(isActive && tab.iconActive ? tab.iconActive : tab.icon) as any}
                size={28}
                color={isActive ? Colors.stupidPurple : 'rgba(255,255,255,0.2)'}
              />
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Record Overlay */}
      <RecordOverlay
        visible={isRecording}
        onClose={() => setIsRecording(false)}
      />
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.stupidBlack,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 14,
    backgroundColor: 'rgba(18,18,18,0.9)',
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    zIndex: 10,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  livePingContainer: {
    width: 10,
    height: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  livePingOuter: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: `${Colors.stupidNeon}60`,
  },
  livePingInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.stupidNeon,
    shadowColor: Colors.stupidNeon,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.stupidPurple,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    gap: 6,
    transform: [{ skewX: '-8deg' }],
    shadowColor: Colors.stupidPurple,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.white,
    fontStyle: 'italic',
    textTransform: 'uppercase',
    letterSpacing: -0.5,
  },
  logoTagline: {
    fontSize: 7,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.3)',
    textTransform: 'uppercase',
    letterSpacing: 3,
    marginTop: 2,
  },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  screenContainer: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    left: '50%',
    marginLeft: -36,
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: Colors.stupidPurple,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.stupidPurple,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.7,
    shadowRadius: 24,
    elevation: 14,
    zIndex: 20,
    borderWidth: 4,
    borderColor: Colors.stupidBlack,
  },
  fabGlow: {
    position: 'absolute',
    inset: 0,
    borderRadius: 22,
    backgroundColor: `${Colors.stupidNeon}20`,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(18,18,18,0.95)',
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    zIndex: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  tabSpacer: {
    width: 80,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.2)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tabLabelActive: {
    color: Colors.stupidPurple,
    opacity: 1,
  },
});
