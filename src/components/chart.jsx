import { LineChart, Line, BarChart,PieChart, Pie, XAxis, YAxis, Bar, CartesianGrid, Tooltip, Legend,ResponsiveContainer } from "recharts"

/*Dummy Data, NEED CONNECT TO SUPABASE*/
   const data = [
      { month: 'jan', income: 200, outcome: 100 },
      { month: 'feb', income: 100, outcome: 50 },
      { month: 'mar', income: 400, outcome: 300 },
      { month: 'apr', income: 500, outcome: 100 },
   ]; 

   {/*Line Chart Funct*/}
export default function LineVer({width, height}) {   

   return (
    <ResponsiveContainer width={width} height={height} >
        <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" stroke="#135763" />
            <YAxis stroke="#10505c" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#2f10dd" strokeWidth={2}/>
            <Line type="monotone" dataKey="outcome" stroke="#b0da09" strokeWidth={2}/>
        </LineChart>
    </ResponsiveContainer>
   )
}

   {/*Bar Chart Funct*/}
export function BarVer ({width, height}) {
    return (
        <>
            <ResponsiveContainer width={width} height={height} >
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" fill="#135763" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar fill="#2f10dd" dataKey="income" strokeWidth={2}/>
                    <Bar fill="#b0da09" dataKey="outcome" strokeWidth={2}/>
                </BarChart>
            </ResponsiveContainer>
        </>
    )
}

   {/*Bar Chart Funct: NOT FINISHED*/}
export function PieVer ({width = "100%", height = "100%"}) {
    return (
        <>
            <ResponsiveContainer width={width} height={height}>

            </ResponsiveContainer>
        </>
    )
}