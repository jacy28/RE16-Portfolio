const Contact = () => {
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Me</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded"
          rows="4"
        ></textarea>
        <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
