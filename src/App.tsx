/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

interface People {
  name: string;
  phone: string;
}

function App() {
  const [blogName, setBlogName] = useState("");
  const [avatar, setavatar] = useState(
    "https://avatars.githubusercontent.com/u/2728331"
  );
  const [content, setContent] = useState("");

  const [listArray, setListArray] = useState<any>([]);

  const [blogData, setBlogData] = useState<[] | any>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [sendloading, setSendLoading] = useState<boolean>(false);

  // const dataSetList = [
  //   "item 1",
  //   "item 2",
  //   "item 3",
  //   "item 4",
  //   "item 5",
  //   "item 6",
  // ]

  // const dataSetList2 = [
  //   {name: "Wale", phone: "080123456789", },
  //   {name: "John", phone: "080453456789", },
  //   {name: "Smith", phone: "0801783456789", },
  //   {name: "Doe", phone: "080123886789", },
  //   {name: "Jane", phone: "080123766789", },
  // ]

  // const singleData = {"name": "Greg", "phone": "080129906789", }

  // const sortedPeople = dataSetList2.filter((item) => item.name !== "Wale")

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   setListArray([...listArray, inputVal]);
  //   setInputVal("");
  // };

  const deleteItem = (selectedItem) => {
    setListArray(listArray.filter((item) => item !== selectedItem));
  };

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://6895f82f039a1a2b2890ff4e.mockapi.io/api/v1/blogs"
      );

      if (response.ok) {
        const data = await response.json();
        setBlogData(data);
        setLoading(false);
      } else {
        console.log("error");
        setLoading(false);
      }

      console.log("fetch response", response);
    } catch (error) {
      console.log("fetch error", error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const PostBlogs = async (e) => {
    e.preventDefault();
    setSendLoading(true);
    const blogDataToSend = {
      createdAt: Date.now(),
      name: blogName,
      avatar: avatar,
      content: content,
    };
    try {
      const response = await fetch(
        "https://6895f82f039a1a2b2890ff4e.mockapi.io/api/v1/blogs",
        { method: "POST", body: JSON.stringify(blogDataToSend) }
      );

      if (response.ok) {
        setSendLoading(false);
        fetchBlogs();
      } else {
        console.log("error");
        setSendLoading(false);
      }

      console.log("fetch response", response);
    } catch (error) {
      console.log("fetch error", error);
      setSendLoading(false);
    } finally {
      setSendLoading(false);
    }
  };

  const deleteBlogs = async (id: string) => {
   
    setSendLoading(true);

    try {
      const response = await fetch(
        `https://6895f82f039a1a2b2890ff4e.mockapi.io/api/v1/blogs/${id}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        setSendLoading(false);
        fetchBlogs();
      } else {
        console.log("error");
        setSendLoading(false);
      }

      console.log("fetch response", response);
    } catch (error) {
      console.log("fetch error", error);
      setSendLoading(false);
    } finally {
      setSendLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  console.log("blog data", blogData);

  return (
    <>
      <p>List of Todos</p>
      {/* <div>
        {sortedPeople.map((item, index) => {
          return (
            <>
            <p>{item.name}</p>
            <p>{item.phone}</p>
            </>
          )
        })}
       </div> */}
      {/* <div>Single Person</div>
       {singleData.name} :  {singleData.phone} */}

      <form onSubmit={PostBlogs} className="grid grid-cols-1 gap-6">
        <input
          type="text"
          value={blogName}
          placeholder="type name..."
          onChange={(e) => setBlogName(e.target.value)}
        />
        <textarea
          className="h-20"
          value={content}
          placeholder="type content..."
          onChange={(e) => setContent(e.target.value)}
        />

        <button disabled={sendloading} className="text-[#fff000]" type="submit">
          {sendloading ? <>sending</> : <>submit</>}
        </button>
      </form>

      {loading ? (
        <>
          <div className="flex items-center">
            <p className="text-4xl">please wait</p>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-left ">
            {blogData.map((item: any, index: number) => {
              return (
                <>
                  <div className="p-4">
                    <img src={item.avatar} width={200} height={200} />
                    <div className="text-3xl font-bold ">{item.name}</div>

                    <div className="">{item.content}</div>
                    <div className="w-max">
                      <button
                        className="flex border-pink-800 border-4 rounded-[8px] px-4 py-4 bg-[#ff0000] text-white"
                        onClick={() => deleteBlogs(item.id)}
                      >
                        {sendloading ? (<>
                        deleting
                        </>) : 
                        (<>
                        delete post
                        </>)}
                      </button>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

export default App;
