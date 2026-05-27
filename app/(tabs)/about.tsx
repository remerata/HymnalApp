import { TopNavBar } from '@/components/TopNavBar';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top },
      ]}
    >
      {/* Top Navigation Bar */}
      <TopNavBar />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.titleText}>ℹ️ About</Text>
          <Text style={styles.subtitle}>Learn more about this app</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* App Information Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={24} color="#1E40AF" />
            <Text style={styles.sectionTitle}>About The Hymnal App</Text>
          </View>
          <Text style={styles.sectionText}>
            The Hymnal App is a digital platform designed to bring the rich tradition of hymns to your fingertips. 
            This application allows you to explore, search, and save your favorite hymns from Church the Body of Christ 
            World Mission's comprehensive collection.
          </Text>
          <Text style={styles.sectionText}>
            Features include:
          </Text>
          <Text style={styles.featureText}>✦ Browse and search thousands of hymns</Text>
          <Text style={styles.featureText}>✦ Save your favorite hymns for quick access</Text>
          <Text style={styles.featureText}>✦ View full lyrics and hymn details</Text>
          <Text style={styles.featureText}>✦ Create and manage custom playlists</Text>
          <Text style={styles.featureText}>✦ Beautiful and intuitive user interface</Text>
        </View>

        {/* Creator Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="person-circle" size={24} color="#1E40AF" />
            <Text style={styles.sectionTitle}>Creator</Text>
          </View>
          <View style={styles.creatorCard}>
            <View style={styles.nameSection}>
              <Text style={styles.creatorName}>Ricky B Remerata Jr.</Text>
              <Text style={styles.creatorRole}>Developer & Creator</Text>
            </View>
            <Text style={styles.creatorBio}>
              A passionate developer dedicated to bringing digital innovation to worship and spiritual music.
            </Text>
          </View>
        </View>

        {/* Father Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="heart" size={24} color="#1E40AF" />
            <Text style={styles.sectionTitle}>Founded By</Text>
          </View>
          <View style={styles.creatorCard}>
            <View style={styles.nameSection}>
              <Text style={styles.creatorName}>Ricky V Remerata Sr.</Text>
              <Text style={styles.creatorRole}>Father & Mentor</Text>
            </View>
            <Text style={styles.creatorBio}>
              Inspirational guide and supporter of this spiritual initiative.
            </Text>
          </View>
        </View>

        {/* Church Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="church" size={24} color="#1E40AF" />
            <Text style={styles.sectionTitle}>Our Church</Text>
          </View>
          <View style={styles.churchCard}>
            <Text style={styles.churchName}>Osmena Parish Church</Text>
            <Text style={styles.churchDescription}>
              A community dedicated to worship, spiritual growth, and spreading God's love.
            </Text>
          </View>
        </View>

        {/* Version Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="code" size={24} color="#1E40AF" />
            <Text style={styles.sectionTitle}>Technical Details</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Version:</Text>
            <Text style={styles.detailValue}>1.0.0</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Platform:</Text>
            <Text style={styles.detailValue}>React Native / Expo</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Year Created:</Text>
            <Text style={styles.detailValue}>2026</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>
            Made with ✝ for the glory of God
          </Text>
          <Text style={styles.copyrightText}>
            © 2026 The Hymnal App. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerContent: {
    marginBottom: 10,
  },
  titleText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E40AF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 28,
    backgroundColor: '#F8FBFF',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1E40AF',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E40AF',
    marginLeft: 12,
  },
  sectionText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
    marginBottom: 8,
    paddingLeft: 8,
  },
  creatorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  nameSection: {
    marginBottom: 10,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 4,
  },
  creatorRole: {
    fontSize: 12,
    color: '#64748B',
    fontStyle: 'italic',
  },
  creatorBio: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
  churchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
  },
  churchName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 8,
  },
  churchDescription: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  detailValue: {
    fontSize: 13,
    color: '#1E40AF',
    fontWeight: '500',
  },
  footerSection: {
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#1E40AF',
    fontWeight: '600',
    marginBottom: 8,
  },
  copyrightText: {
    fontSize: 12,
    color: '#94A3B8',
  },
});
