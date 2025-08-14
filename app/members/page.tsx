export default function page({params}:{params:{memCode:string}}){

    const{memCode} = params
return(
    <div>
        <h1 className="text-2xl text-center">
            สวัสดี สมาชิก รหัส : {memCode}
        </h1>
        <hr/>
        <p className="text-2xl text-center">
            ยินดีตอนรับเข้าสู้หน้าการสมัคร สมาชิก เพื่อความสะดวกและอภิสิทธิ์ในเรื่องต่างๆ
        </p>
    </div>
)
}