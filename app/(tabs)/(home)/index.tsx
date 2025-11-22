import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, FlatList, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


function handlePress() {
  alert('Button pressed');
}

function handleTouchablePress() {
  alert('Byyutton pressed');
}


const animals = [
  {
    id: 1,
    name:"cat"
  },
  {
    id: 2,
    name:"dog"
  },
  {
    id: 3,
    name:"mouse"
  },
  {
    id: 4,
    name:"rabbit"
  },  
  {
    id: 5,
    name:"elephant"
  },
  {
    id: 6,
    name:"tiger"
  },
  {
    id: 7,
    name:"lion"
  },
  {
    id: 8,
    name:"snake"
  },
  {
    id: 9,
    name:"crocodile"
  },
  {
    id: 10,
    name:"bear"
  },
  {
    id: 11,
    name:"deer"
  },
  {
    id: 12,
    name:"fox"
  },
  {
    id: 13,
    name:"owl"
  },
  {
    id: 14,
    name:"rabbit"
  },
  {
    id: 15,
    name:"snake"
  },
  {
    id: 16,
    name:"tiger"
  },
  {
    id: 17,
    name:"wolf"
  },
  {
    id: 18,
    name:"zebra"
  },  
]

const birds = [
  {
    id: 1,
    name:"parrot"
  },
  {
    id: 2,
    name:"pigeon"
  },
  {
    id: 3,
    name:"peacock"
  },
  {
    id: 4,
    name:"penguin"
  },
  {
    id: 5,
    name:"peacock"
  },
]
export default function App() {
  const [age, setAge] = useState<number | null>(null);
  const [renderSet, setRenderSet] = useState<"animals" | "birds">("animals");
  const [isRefreshing, setIsRefreshing] = useState(false);
  return (
    <SafeAreaView className='flex-1 items-center justify-center bg-gray-600'>
   <Link href="/details">
  <Text className="text-white font-semibold text-2xl">
    Goto Details Page
  </Text>
</Link>

      <Text className='text-yellow-500 font-semibold text-2xl'>Home Page</Text>
      <Button title='Test button' onPress={handlePress} />
      <TouchableOpacity activeOpacity={0.5} onPress={handleTouchablePress} className='bg-white p-4 rounded-lg mt-5'>
        <Text className='text-black font-semibold text-xl'>Touchable</Text>
      </TouchableOpacity>
      {age && (<View className='mt-5 text-2xl'>
        <Text>My age is {age}</Text>
      </View>)}
      <View className='mt-5'>
<Text className='text-white'>Enter your age</Text>
     <TextInput className='border-2 border-black p-2 rounded-lg mt-5 text-white' placeholder='Enter your age' keyboardType='default' onChangeText={(value) => setAge(Number(value))}/>
      </View>

      
      
    {/* <View className='h-1/4'>
      <ScrollView> 
  {animals.map(item => (
    <View key={item.id}className='p-2'>
      <Text className='text-white text-4xl p-2 bg-green-400 rounded-lg'>{item.name}</Text>
    </View>
  ))}
  </ScrollView>
      </View> */}

      <Text className='text-white text-2xl'>--------------------------</Text>
      
      <View className='h-1/4'>
        <FlatList
  data={renderSet === "animals" ? animals : birds}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <View key={item.id} className='p-2'>
      <Text className='text-white text-4xl p-2 bg-green-400 rounded-lg'>
        {item.name}
      </Text>
    </View>
          )}
          ListEmptyComponent={()=>(
            <Text className='text-white text-2xl'>No data</Text>
          )}
          ListHeaderComponent={()=>(
            <Text className='text-white text-2xl'>Start of list</Text>
          )}
          ListFooterComponent={()=>(
            <Text className='text-white text-2xl'>End of list</Text>
          )}
          onRefresh={() => {
            setIsRefreshing(true);
            setTimeout(() => {
              setRenderSet(renderSet === "animals" ? "birds" : "animals")
    setIsRefreshing(false);
  }, 800);
          }} 
          refreshing={isRefreshing}
/>

        
</View>

      
    </SafeAreaView>
  );
}
