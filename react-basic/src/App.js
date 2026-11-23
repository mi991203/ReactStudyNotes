import { useState } from 'react'
import './App.scss'

function MyProfile() {
  const userinfo = {
    "name": "romanshao",
    "avatorURL": "https://react.dev/images/docs/scientists/yXOvdOSs.jpg",
    "imageSize": 90
  }

  return (
    <div>
      <h1>{userinfo.name}</h1>
      <img
        className="avator"
        src={userinfo.avatorURL}
        style={
          {
            height: userinfo.imageSize,
            width: userinfo.imageSize
          }
        }
      />
    </div>

  )
}

function MyDubbleButton() {
  const [count, setCount] = useState(0)

  const clickFunc = () =>{
    setCount(count + 1)
  }

  return (
    <div>
      <h1>独立更新的计数器</h1>
      <MyButton count={count} clickFunc={clickFunc} />
      <MyButton count={count} clickFunc={clickFunc} />
    </div>
  );
}

function MyButton({ count, clickFunc }) {

  return (
    <button onClick={clickFunc}>点了 {count} 次</button>
  )
}

function MyUl() {
  const products = [
    { title: 'Cabbage', id: 1 },
    { title: 'Garlic', id: 2 },
    { title: 'Apple', id: 3 },
  ];

  const liItems = products.map(item => {
    return (<li key={item.id}>{item.title}</li>)
  })

  return (
    <ul>
      {liItems}
    </ul>
  )
}


function App() {

  return (
    <div className="App">
      <MyDubbleButton></MyDubbleButton>
    </div>
  );
}

export default App;


