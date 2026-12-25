import Card from './components/Cards.jsx'
const App = () => {
  return (
    <div className="parent">
      <Card
        username="Utkarh"
        age="21"
        img="https://images.unsplash.com/photo-1796499391671-89a176c36eee?q=80&w=1078&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        username="Asmit"
        age="20"
        img="https://images.unsplash.com/photo-1791827296475-a3742d44727d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        username="Ellie"
        age="08"
        img="https://images.unsplash.com/photo-1797924943428-0a120f18be43?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
    </div>
  );
}

export default App
