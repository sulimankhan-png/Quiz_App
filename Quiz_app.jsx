import React, { useRef, useState } from 'react'
import './Quiz_app.css'
import { data } from './Data1';

const Quiz_app = () => {
  let [index, setindex] = useState(0);
  let [question, setquestion] = useState(data[index])
  let [lock, setlock] = useState(false);
  let [score, setscore] = useState(0);
  let [result, setresult]=useState(false)

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let option_array = [option1, option2, option3, option4];

  const check = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add("corret")
        setlock(true)
      }
      else {
        e.target.classList.add("wrong")
        setlock(true)
        option_array[question.ans - 1].current.classList.add("corret")
      }
    }
  }

  const next=()=>{
    if(lock===true){
      if(index===data.length-1){
        setresult(true);
        return 0;
      }
      setindex(++index);
      setquestion(data[index]);
      setlock(false);
      option_array.map((option)=>{
        option.current.classList.remove("wrong")
        option.current.classList.remove("corret")
      })
    }
    }
    const reset=()=>{
      setindex(0);
      setquestion(data[0]);
      setscore(0);
      setlock(false);
      setresult(false)
  }

  return (

    <>
      <div className='container'>
        <h2>Quiz App</h2>
        {result? <></>:<>
        <h5>{index + 1}. {question.question}</h5>
        <ul>
          <li ref={option1} onClick={(e) => { check(e, 1) }}>{question.option1}</li>
          <li ref={option2} onClick={(e) => { check(e, 2) }}>{question.option2}</li>
          <li ref={option3} onClick={(e) => { check(e, 3) }}>{question.option3}</li>
          <li ref={option4} onClick={(e) => { check(e, 4) }}>{question.option4}</li>
        </ul>
        <button onClick={next}>Next</button>

        <p>{index} out of {data.length} question</p></>}
        {result? <>
        <h>your scored {score} out of {data.length}</h>
        <button onClick={reset}>Reset</button>
        </>:<></>}
      </div>
    </>
  )
}

export default Quiz_app
