import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

type CatProps = {
    cat_name: string;
    cat_age: number;
    cat_color: string;
};

export const Cat = (props: CatProps) => {
    const cat_name = props.cat_name ?? "Whiskers";
    const cat_age = props.cat_age ?? 3;
    const cat_color = props.cat_color ?? "tabby";
    return (
        <View>
            <Text>This is a cat component.</Text>
            <Text>This cat has name: 
                {cat_name}, {cat_age} YO. 
                Color this cat is {cat_color}.
            </Text>
        </View>
    );
}