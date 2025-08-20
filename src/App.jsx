import { useState } from 'react'
import './App.css'
import About from './component/About'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
const App = () => {
  //   // them todo vao danh danh sach 
  //   const [TenTodo, setTodo] = useState("")
  //   const [danhSach, setList] = useState([])
  //   const [edit, setEdit] = useState(null);

  //   // tao ham xl sk 
  //   const HandleValue = () => {
  //     if (TenTodo.trim() === '') {
  //       alert("Vui long nhap vao")
  //       return;
  //     }
  //     const NewTodo = {
  //       id: danhSach.length + 1,
  //       Ten: TenTodo,
  //     };
  //     setList([...danhSach, NewTodo]); // sao chep danh sach cu va them todo moi
  //     setTodo(""); // xoa input 
  //   }
  //   // xóa todo '
  //   const HandleDelete = (id) => {
  //     // tao mot mang luu moi 
  //     let newList = [];
  //     for (const item of danhSach) {
  //       if (item.id === id) {
  //         continue; // tim thay id can xoa thi bo qua 
  //       } else {
  //         newList.push(item); //0 tim thay thi them vao mang moi
  //       }
  //     }
  //     setList(newList); // cap nhat danh sach moi
  //   }

  //   const HandleEdit = (id, currentTodo) => {
  //     setTodo(currentTodo);
  //     setEdit(id);
  //   }
  //   const EditUpdate = (id) => {
  //     // duyet qua danh sach todo
  //     for (const item of danhSach) {
  //       item.id === id ? { ...item, Ten: TenTodo } : item;
  //     }
  //     setTodo("");
  //     setEdit(null); // reset edit state
  //   }
  //   const Check = (id) => {
  //     let newList = [];
  //     for (const item of danhSach) {
  //       if (item.id === id) {
  //         const newTodo = {
  //           id: id,
  //           Ten: TenTodo,
  //           mark: true
  //         }
  //         newList.push(newTodo);
  //         setList([...danhSach, newTodo]); // cap nhat danh sach voi todo moi
  //       } else {
  //         newList.push(item); // neu khong phai id can check thi them vao danh sach moi
  //       }
  //     }
  //   }
  //   return (
  //     <>
  //       <h1>Danh sach cong viec</h1>
  //       <div className="todo_container">
  //         <input type="text" placeholder='Enter nhap' id="name" value={TenTodo} onChange={(e) => setTodo(e.target.value)} />
  //         <button onClick={() => HandleValue()}>Add</button>
  //       </div>
  //       <div>
  //         <ul>
  //           {danhSach.map((item) => {
  //             return (
  //               <li key={item.id}>
  //                 Ten Nguoi Lam {item.Ten}
  //                 <button onClick={() => HandleDelete(item.id)} >Remove</button>
  //                 <button onClick={() => HandleEdit(item.id, item.Ten)}> EDIT</button>
  //                 {
  //                   item.mark ?
  //                     <button onClick={() => Check(item.id)}>Da Hoan Thanh</button> :
  //                     <button onClick={() => Check(item.id)}>Chua Hoan Thanh</button>
  //                 }
  //               </li>
  //             )
  //           })}
  //         </ul>
  //       </div>
  //     </>
  //   );
  return (
    <>

      <header className="link">
        <Link to="/"></Link>
        <Link to="/About"></Link>
        <Link to="/Tour"></Link>
        <Outlet />
      </header>
    </>

  )
};

export default App
