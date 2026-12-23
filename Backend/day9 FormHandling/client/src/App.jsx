// import MulterUploadForm from './components/MulterUploadForm';
// import ThemeToggle from './components/ThemeToggle';

// export default function App() {
//   return (
//     <main className="relative flex min-h-screen items-center justify-center bg-slate-100 p-4 transition-colors dark:bg-slate-950">
//       <div className="absolute top-4 right-4">
//         <ThemeToggle />
//       </div>
//       <MulterUploadForm />
//     </main>
//   );
// }


import { useForm } from 'react-hook-form';
import axios from 'axios';

const App = () => {

  const { register, handleSubmit } = useForm({ name: '', email: '', file: [] });


  const submitHandler = async (data) => {
    try {
      
      if (data.file.length === 0 || !data.file) {
        console.error('No files selected');
        return;
      }
      else if (data.file.length > 4) {
        console.error('You can only upload up to 4 files');
        return;
      }

      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      // formData.append('file', data.file[0]);
      
      for (let i = 0; i < data.file.length; i++) {
        formData.append('images', data.file[i]);
      }

      console.log(data);
      // console.log(formData);
      axios.post('http://localhost:3000/file', formData);
    } catch (error) {
      console.error(error);
    }
  };


  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <form className="space-y-4" onSubmit={handleSubmit(submitHandler)} >
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Name
          </label>
          <input type="text" id="name" placeholder="Enter your name"
            {...register('name', { required: true })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input type="text" name="email" id="email" placeholder="Enter your email"
            {...register('email', { required: true })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            File
          </label>
          <input type="file" name="file" id="file"
            {...register('file', { required: true })} multiple
            className="block w-full text-sm text-slate-500 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100 focus:outline-none"
          />
        </div>

        <input
          type="submit" value="Submit"
          className="w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none"
        />
      </form>
    </div>
  )
}

export default App