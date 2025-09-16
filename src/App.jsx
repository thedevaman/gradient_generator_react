import React, { useEffect, useState } from "react";
import { ToastContainer,toast } from "react-toastify";

const App = ()=>{

  const [num,setNum] = useState(12)
  const [type,setType] = useState("linear")
  const [gradients,setGradients] = useState([])

  const getHexColorCode = () =>{

    const rgb = 255*255*255
    const random = Math.random() * rgb
    const int = Math.floor(random)
    const hexCode = int.toString(16)
    const colorHex = hexCode.padEnd(6,"0")
     return `#${colorHex}`
  }

  const generateGradient = ()=>{
    const colors = []
    for(let i=0; i<num ; i++)
    {
      const color1 = getHexColorCode()
      const color2 = getHexColorCode()
      const degree = Math.floor(Math.random()*360)
      const degreeString = `${degree}deg`
      if(type=== "linear")
      {
      colors.push({
        gradient:`linear-gradient(${degreeString},${color1},${color2})`,
        css : `background:'linear-gradient(${degreeString},${color1},${color2})'`
      })
    }

    if(type == "radial")
    {
       colors.push({
        gradient:`radial-gradient(circle,${color1},${color2})`,
        css : `background:'radial-gradient(circle,${color1},${color2})'`
      })
    }
    }
     setGradients(colors)

  }

  const onCopy = (css)=>{

    navigator.clipboard.writeText(css)    
    toast.success("Code Copied !", {position:'top-center'})
  }

  useEffect(()=>{
    generateGradient()
  },[num,type])

return(
  <div className="min-h-screen bg-white py-12">
    <div className="w-9/12 mx-auto space-y-8">
      <div className="flex justify-between p-2 rounded-lg" style={{background:getHexColorCode()}}>
         <h1 className="text-3xl font-bold">
          🎨 
          Gradient Generator</h1>
          <div className="flex gap-4">
            <input
            className="border border-slate-300 bg-white rounded-lg w-[100px] p-2"
            placeholder="12"
            value={num}
            onChange={(e)=>setNum(Number(e.target.value))}
            />
            <select value={type} className="border border-slate-300 bg-white rounded-lg w-[100px] p-2"
            onChange={(e)=>setType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>
            <button className="px-16 py-2 bg-indigo-500 rounded-lg font-medium text-white" onClick={generateGradient}>Generate</button>

          </div>
          
      </div>

      <div className="grid grid-cols-4 gap-4">
        {gradients.map((item,index)=>(

        <div key={index} className="h-[180px] rounded-xl relative"
        style={{
          background:item.gradient
        }}
        >
        <button className="bg-black/50 text-white rounded absolute bottom-3 right-3 py-1 px-2 text-[10px]" onClick={()=> onCopy(item.css)}>COPY</button>
        </div>

        ))
        }
      </div>

    </div>
    <ToastContainer />
  </div>
)
}

export default App