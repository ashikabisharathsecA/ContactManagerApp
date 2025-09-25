import React, { useState } from 'react';
import { SafeAreaView, FlatList, View, Text, StyleSheet } from 'react-native';
import CustomInput from './src/components/common/CustomInput';
import ContactListItem from './src/components/common/ContactListItem';
import { sampleContacts, Contact as ContactType } from './src/data/contactsData';
import { Colors, Spacing } from './src/styles/globalStyles';

export default function App() {
  const [contacts, setContacts] = useState<ContactType[]>(sampleContacts || []);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Filter contacts based on search term
  const filteredContacts = contacts.filter((contact) => {
    const term = searchTerm.toLowerCase();
    return (
      contact.firstName.toLowerCase().includes(term) ||
      contact.lastName.toLowerCase().includes(term) ||
      contact.email.toLowerCase().includes(term) ||
      contact.company.toLowerCase().includes(term)
    );
  });

  // Toggle favorite safely
  const toggleFavorite = (id: string) => {
    const updated = contacts.map((c) =>
      c.id === id ? { ...c, favorite: !c.favorite } : c
    );
    setContacts(updated);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search input */}
      <CustomInput
        label="Search Contacts"
        value={searchTerm}
        onChangeText={setSearchTerm}
        leftIcon="search"
      />

      {/* Contact list */}
      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          item ? (
            <ContactListItem
              contact={item}
              onPress={(c: ContactType) => console.log('Pressed:', c.firstName)}
              onToggleFavorite={toggleFavorite}
            />
          ) : null
        }
        contentContainerStyle={{ paddingBottom: 50 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No contacts found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    marginTop: Spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: Colors.text.secondary,
    fontSize: 16,
  },
});
