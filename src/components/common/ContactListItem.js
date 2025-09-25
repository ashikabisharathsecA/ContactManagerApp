import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors, Fonts, Spacing } from '../../styles/globalStyles';

const { width } = Dimensions.get('window');
const AVATAR_SIZE = width * 0.15;

const ContactListItem = memo(({ contact, onPress, onToggleFavorite }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(contact)}
      activeOpacity={0.8}
    >
      {/* Avatar */}
      <Image source={{ uri: contact.avatar }} style={styles.avatar} />

      {/* Contact info */}
      <View style={styles.info}>
        <Text style={styles.name}>
          {contact.firstName} {contact.lastName}
        </Text>
        <Text style={styles.company}>{contact.company}</Text>
      </View>

      {/* Favorite star */}
      <TouchableOpacity
        style={styles.favoriteBtn}
        onPress={() => onToggleFavorite?.(contact.id)}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={
          contact.favorite ? 'Remove from favorites' : 'Mark as favorite'
        }
      >
        <Icon
          name={contact.favorite ? 'star' : 'star-border'}
          size={28}
          color={contact.favorite ? Colors.accent : Colors.text.secondary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    marginRight: Spacing.md,
    backgroundColor: Colors.border,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: Fonts.medium,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  company: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  favoriteBtn: {
    padding: Spacing.xs,
  },
});

export default ContactListItem;
