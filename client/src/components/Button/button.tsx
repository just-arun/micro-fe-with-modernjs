// @ts-ignore
import { useState } from 'react'


export const Button = ({children}: any) => {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count+1)}>{count} {!!children ? children : "click what other"}</button>
  )
}

export default Button