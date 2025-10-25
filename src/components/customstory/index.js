// WhatsAppStory.js
import React, { useRef, useState, useEffect } from 'react';
import { View, Dimensions, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');

const storiesData = [
  { id: '1', type: 'image', url: 'https://placeimg.com/640/480/nature' },
  { id: '2', type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: '3', type: 'image', url: 'https://placeimg.com/640/480/tech' },
];

const WhatsAppStory = ({ onClose }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextStory = () => {
    if (index < storiesData.length - 1) {
      setIndex(index + 1);
    } else {
      onClose && onClose();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!paused && storiesData[index].type === 'image') nextStory();
    }, 5000); // 5 sec per image
    return () => clearTimeout(timer);
  }, [index, paused]);

  const story = storiesData[index];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{ flex: 1 }}
        activeOpacity={1}
        onPress={() => nextStory()}
        onLongPress={() => setPaused(true)}
        onPressOut={() => setPaused(false)}
      >
        {story.type === 'image' ? (
          <Image source={{ uri: story.url }} style={styles.media} />
        ) : (
          <Video
            source={{ uri: story.url }}
            style={styles.media}
            resizeMode="cover"
            paused={paused}
            repeat
          />
        )}
      </TouchableOpacity>
      <View style={styles.progressBar}>
        {storiesData.map((_, i) => (
          <View
            key={i}
            style={[
              styles.progress,
              { flex: i === index ? 1 : 0, backgroundColor: i <= index ? 'white' : 'rgba(255,255,255,0.5)' },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  media: { width, height, resizeMode: 'cover' },
  progressBar: {
    position: 'absolute',
    top: 50,
    left: 10,
    right: 10,
    height: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progress: {
    height: '100%',
    backgroundColor: 'white',
    marginHorizontal: 2,
  },
});

export default WhatsAppStory;
