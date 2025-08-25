/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
} from 'react-native';

function App(): React.JSX.Element {
  const [count, setCount] = React.useState(0);

  return (
    <>
      {/* <Header/> */}
      {/* <View style={{height: 100, backgroundColor: 'red'}}/> */}
      <ScrollView>
        <Pressable style={{backgroundColor: 'blue', paddingTop: 100}} onPress={() => {
          console.log('pressed');
          setCount(c => c + 1);
        }}>
          <Text>Press me</Text>
        </Pressable>
        {Array.from({length: count}).map((_, i) => (
          <TextInput
            style={{ height:50, borderColor: 'yellow', backgroundColor: 'pink', borderWidth: 5, width: '50%' }}
            key={i}
            autoFocus={i === count - 1}>
              Item {i + 1}
          </TextInput>
        ))}
      </ScrollView>
    </>
  );
}

export default App;
