import { useState } from 'react'
import './App.scss'
import Gallery from './import_and_export/Gallery.js'
import Profile from './props/Profile.js'
import { getImageUrl } from './utils/url.js'
import { Card } from './props/Card.js'
import { Item } from './condition/Item.js'
import { Ul } from './list/ul.js'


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

    const clickFunc = () => {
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

function A ({handleClick}) {
    const name = "Roman"
    return <button onClick={() => handleClick(name)}>点击按钮</button>
}

function B(props) {
    return <div>Your name is {props.name}</div>
}

function App() {
    const [name, setName] = useState('')
    const handleClick = (name) => {
        console.log(name)
        setName(name)
    }
    return (
        <div>
            Demo:
            <br/>
            <A handleClick={handleClick} />
            <B name={name} />
        </div>
    );
}

export default App;


