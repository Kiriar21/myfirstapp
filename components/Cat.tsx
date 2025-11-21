// components/Cat.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from "react-native";

type CatProps = {
  cat_name?: string;
  cat_age?: number;
  cat_hungry?: boolean;
};

export const Cat: React.FC<CatProps> = ({
  cat_name = "Whiskers",
  cat_age = 3,
  cat_hungry: initialHungry = true,
}) => {
  const [catHungry, setCatHungry] = useState<boolean>(initialHungry);
  const [catPet, setCatPet] = useState<number>(0);

  const { width } = useWindowDimensions();
  const isWide = width >= 600; // proste rozróżnienie mobile vs większy ekran (tablet / web)

  const imageSrc = catHungry
    ? "https://reactnative.dev/docs/assets/p_cat2.png"
    : "https://reactnative.dev/docs/assets/p_cat1.png";

  const statusText = catHungry ? "I'm hungry!" : "I'm full!";

  const handleFeed = () => {
    if (catHungry) setCatHungry(false);
  };

  const handlePet = () => {
    setCatPet((prev) => prev + 1);
  };

  return (
    <View
      style={[
        styles.card,
        isWide && styles.cardWide, // na szerokich ekranach karta węższa i wycentrowana
      ]}
    >
      <View
        style={[
          styles.header,
          isWide && styles.headerWide, // na dużych ekranach header w jednej linii
        ]}
      >
        <Text style={styles.title}>{cat_name}</Text>
        <Text style={styles.age}>{cat_age} years old</Text>
      </View>

      <View
        style={[
          styles.content,
          isWide && styles.contentWide, // na dużych ekranach tekst + obrazek obok siebie
        ]}
      >
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{statusText}</Text>
        </View>

        <View style={styles.imageWrapper}>
          <Image source={{ uri: imageSrc }} style={styles.image} />
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={[
            styles.button,
            styles.buttonPrimary,
            !catHungry && styles.buttonPrimaryDisabled,
          ]}
          onPress={handleFeed}
          disabled={!catHungry}
        >
          <Text style={styles.buttonPrimaryText}>
            {catHungry ? "Feed me!" : "Thanks!"}
          </Text>
        </Pressable>

        <Pressable style={[styles.button, styles.buttonSecondary]} onPress={handlePet}>
          <Text style={styles.buttonSecondaryText}>Pet me 😢</Text>
        </Pressable>
      </View>

      <Text style={styles.pettedText}>
        Petted: <Text style={styles.pettedStrong}>{catPet}</Text> times
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 420,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  cardWide: {
    alignSelf: "center",
  },
  header: {
    marginBottom: 12,
  },
  headerWide: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  age: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  content: {
    alignItems: "center",
    marginBottom: 16,
  },
  contentWide: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  statusBox: {
    marginBottom: 12,
  },
  statusText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
    textAlign: "center",
  },
  imageWrapper: {
    width: 220,
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  actions: {
    flexDirection: "column",
    gap: 10,
    marginBottom: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: "#2563EB",
  },
  buttonPrimaryDisabled: {
    backgroundColor: "#9CA3AF",
  },
  buttonPrimaryText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 15,
  },
  buttonSecondary: {
    backgroundColor: "#F3F4F6",
  },
  buttonSecondaryText: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 15,
  },
  pettedText: {
    fontSize: 14,
    color: "#374151",
  },
  pettedStrong: {
    fontWeight: "700",
  },
});
