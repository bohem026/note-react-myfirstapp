import './App.css';
import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { Add, Sub } from './components/Math';
import Card from './components/productCard';
import icon from './electric-appliance.png';

export const PI = 3.14;

//구조 분해 할당
const product = { title: '노트북1', price: '2500000' };
// const title = product.title;
// const price = product.price;
const { title, price } = product; //구조분해 할당
console.log(title, price);

// function ProductCard(props) {
// props.title, props.price
function ProductCard({ title, price }) {
  return (
    <div className="cardItem">
      <h3>{title}</h3>
      <p>{price}</p>
    </div>
  );
}
function Counter() {
  /*
  const data = useState(0); //초기값 0 설정, [0, 함수]  [초기값, 변경함수]
  const count = data[0];
  const setCount = data[1];
  */
  const [count, setCount] = useState(0);

  return (
    <>
      {console.log('코드 생성')}
      <p>현재값: {count}</p>
      <button
        onClick={() => {
          console.log('클릭');
          setCount(count + 1);
          console.log(count);
        }}
      >
        +1
      </button>
    </>
  );
}

function InputBox() {
  //초기값 생성
  const [msg, setMsg] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${msg}님 반갑습니다.`);
  };
  return (
    <form onSubmit={handleSubmit}>
      이름:
      <input
        type="text"
        onChange={(e) => {
          console.log(e.target.value);
          setMsg(e.target.value);
        }}
      />
      {/* <p>{msg}</p> */}
      <button>전송</button>
    </form>
  );
}

function Greeting({ isLogin }) {
  return <>{isLogin ? <button>로그아웃</button> : <button>로그인</button>}</>;
  // if (isLogin) {
  //   return (
  //     <>
  //       <p>환영합니다.</p>
  //       {/* {isLogin && <button>로그아웃</button>} */}

  //     </>
  //   );
  // }
  // return <p>로그인이 필요합니다.</p>;
}

function App() {
  const ADMIN_PW = '1234';
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(false);
  const card = { title: '노트북', price: '2,000,000' };

  const items = [
    { id: 1, title: '노트북1', price: '1,200,000' },
    { id: 2, title: '노트북2', price: '1,500,000' },
    { id: 3, title: '노트북3', price: '2,000,000' },
    { id: 4, title: '노트북4', price: '2,500,000' },
  ];

  const listbyFor = [];
  for (let i = 0; i < items.length; i++) {
    listbyFor.push(<Card key={items[i].id} title={items[i].title} price={items[i].price} />);
  }

  const listbyForof = [];
  for (const item of items) {
    listbyForof.push(<Card key={item.id} title={item.title} price={item.price} />);
  }

  const listbyMap = items.map((item) => <Card key={item.id} title={item.title} price={item.price} />);

  // function handleClick() {
  //   alert("버튼이 클릭됨!");
  // }
  const handleClick = () => {
    alert('버튼이 클릭됨!');
  };
  const handleLogin = () => {
    if (ADMIN_PW === password) {
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  };
  return (
    <div>
      <Header title="myshop" />

      <img src="electric-appliance.png" alt="" />
      <img src={icon} alt="" />

      {Add(10, 20)}
      {Sub(20, 10)}
      <ProductCard title="노트북1" price="2,500,000원" />
      <ProductCard title="노트북2" price="1,500,000원" />
      <ProductCard title="노트북3" price="1,000,000원" />
      <hr />
      <Counter />
      <hr />
      <button onClick={handleClick}>입력</button>
      <hr />
      <InputBox />
      <hr />
      <h2>관리자 로그인</h2>
      <input type="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>입력</button>
      <br />
      <Greeting isLogin={isLogin} />
      <hr />
      <h2>리스트 렌더링</h2>
      <h3>for 반복문</h3>
      {listbyFor}
      <h3>for of 반복문</h3>
      {listbyForof}
      <h3>map</h3>
      {listbyMap}
      <Footer />
    </div>
  );
}

export default App; //기본 내보내기
