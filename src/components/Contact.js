const Contact = () => {
    return (
        <div>
            <h2 className="font-bold text-2xl text-center py-5 ">Contact Us </h2>
            <form className="w-6/12">
                <input type="text" placeholder="Your name" className="border border-black rounded-2xl m-2 p-2"></input>
                <input type="text" placeholder="Your email" className="border border-black rounded-2xl m-2 p-2"></input>
                <input type="text" placeholder="Message" className="border border-black rounded-2xl m-2 p-2 w-4/7 h-20"></input>
                <button type="submit" className="p-2 my-2 bg-gray-800 text-white rounded-lg cursor-pointer">Submit</button>
            </form>
        </div>
    )
}

export default Contact;