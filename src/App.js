import './App.css';
import "bootstrap-icons/font/bootstrap-icons.css";

import Home from './pages/Home';
import Login from './pages/login';
import MovieDetails from './pages/MovieDetails';
import MoviesList from './pages/MoviesList';
import Navbar from './pages/navpar';
import NotFound from './pages/notfound';
import Register from './pages/register';
import Todo from './pages/todo';
import {BrowserRouter , Route,Switch} from 'react-router-dom';
import { useSelector } from 'react-redux';
import Favorites from './pages/Favorites';
import MoviesListt from './pages/MoviesListt';
// import { LangContext } from './Context/LangContext';
// import React from 'react';

function App() {
  // const MyTheme =useSelector((state) => state.myThemeReducer.theme);
  const MyLang =useSelector((state) => state.myLangReducer.lang);
  // const [contextLang, setContextLang] = React.useState("EN from context");
  return (
    //  className={` ${MyTheme ==="light" ?"bg-light text-dark":"bg-dark text-light"}`}
    <>
    <div dir={MyLang ==="EN" ?"ltr":"rtl"}>
    {/* <LangContext.Provider value={{ contextLang, setContextLang }}> */}
    <BrowserRouter>
    <Navbar />
      <Switch>
      <Route exact path='/' component={Home}/> 
      <Route exact path='/register' component={Register}/> 
      <Route exact path='/login' component={Login}/> 
      <Route exact path='/todo' component={Todo}/>
      <Route exact path='/movies' component={MoviesList}/>
       <Route exact path="/movie/:id" component={MovieDetails} /> 
        <Route exact path='/new' component={MoviesListt}/>
       <Route exact path="/favorites" component={Favorites} />
      <Route exact path="/todo" component={Todo} />
      <Route exact path='*' component={NotFound}/> 
      </Switch>
    </BrowserRouter>
    {/* </LangContext.Provider> */}
    </div>
    </>
  );
}

export default App;
