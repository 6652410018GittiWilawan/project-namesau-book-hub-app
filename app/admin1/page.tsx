export default function page({params}:{params:{adminCode:string}}){

    const{adminCode} = params
return(
    <div>
        <h1 className="text-2xl text-center">
            สวัสดี แอดมิน รหัส : {adminCode}
        </h1>
        <hr/>
        <p className="text-2xl text-center">
            ยินดีตอนรับเข้าสู้หน้าต่างการจัดการบัญชีสมาชิก  
        </p>
    </div>
)
}