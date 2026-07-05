// src/components/Contact.jsx
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { EMAIL_JS_SERVICE_ID, EMAIL_JS_TEMPLATE_ID, EMAIL_JS_PUBLIC_KEY } from "../constants";

const MAX_NAME_LENGTH = 80;
const MAX_MESSAGE_LENGTH = 2000;
const MIN_FILL_TIME_MS = 1500;
const SUBMIT_COOLDOWN_MS = 10000;

const isControlChar = (char) => {
  const code = char.charCodeAt(0);
  return (code >= 0 && code <= 8) || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127;
};

const containsControlChars = (value) => [...value].some((char) => isControlChar(char));

const sanitizeName = (value) => value.replace(/[^a-zA-Z\s.'-]/g, '').trim().slice(0, MAX_NAME_LENGTH);

const sanitizeMessage = (value) => [...value]
  .filter((char) => !isControlChar(char))
  .join('')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, MAX_MESSAGE_LENGTH);

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const Contact = () => {
  const formRef = useRef();
  const formStartedAtRef = useRef(Date.now());
  const lastSubmitAtRef = useRef(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [website, setWebsite] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const now = Date.now();

    if (website.trim() !== "") {
      setLoading(false);
      toast.success("Message sent successfully!", {
        position: 'bottom-right',
      });
      return;
    }

    if (now - formStartedAtRef.current < MIN_FILL_TIME_MS) {
      setLoading(false);
      toast.error("Please take a moment to complete the form.", {
        position: 'bottom-right',
      });
      return;
    }

    if (now - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS) {
      setLoading(false);
      toast.error("Please wait a few seconds before sending another message.", {
        position: 'bottom-right',
      });
      return;
    }

    if (!EMAIL_JS_SERVICE_ID || !EMAIL_JS_TEMPLATE_ID || !EMAIL_JS_PUBLIC_KEY) {
      setLoading(false);
      toast.error("Contact service is temporarily unavailable.", {
        position: 'bottom-right',
      });
      return;
    }

    const username = sanitizeName(form.name);
    const user_email = form.email.trim().toLowerCase();
    const user_message = sanitizeMessage(form.message);

    if (username === '' || user_email === '' || user_message === '') {
      setLoading(false);
      toast.error("Please fill all the fields.", {
        position: 'bottom-right',
      });
      return;
    }

    if (!isValidEmail(user_email)) {
      setLoading(false);
      toast.error("Please enter a valid email address.", {
        position: 'bottom-right',
      });
      return;
    }

    if (containsControlChars(form.name) || containsControlChars(form.message)) {
      setLoading(false);
      toast.error("Your input contains unsupported characters.", {
        position: 'bottom-right',
      });
      return;
    }

    lastSubmitAtRef.current = now;

    emailjs
      .send(
        EMAIL_JS_SERVICE_ID,
        EMAIL_JS_TEMPLATE_ID,
        {
          from_name: username,
          to_name: "Mohamed Aziz Abdellaoui",
          reply_to: user_email,
          to_email: "azizabdellewi@gmail.com",
          message: user_message,
        },
        EMAIL_JS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          toast.success("Message sent successfully!", {
            position: 'bottom-right',
          });
          setForm({
            name: "",
            email: "",
            message: "",
          });
          setWebsite("");
          formStartedAtRef.current = Date.now();
        },
        (error) => {
          setLoading(false);
          console.error('Contact form submission failed', error);
          toast.error("Uh, oh! Something went wrong. Please try again later.", {
            position: 'bottom-right',
          });
        }
      );
  };

  return (
    <div className='relative z-0 bg-black w-screen min-h-screen mt-12 pb-20'>
      <div className='text-white contact overflow-x-hidden pt-12 mt-8' id='contact'>
        <div className='z-10 w-full sm:w-[650px] m-auto p-4 sm:p-8 rounded-2xl'>
          <p className='font-light'>REACH OUT TO ME</p>
          <h2 className='text-5xl font-extrabold mt-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-pink-500'>Contact.</h2>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className='mt-12 flex flex-col gap-8'
          >
            <label className='flex flex-col'>
              <span className='sr-only' aria-hidden='true'>Website</span>
              <input
                type='text'
                name='website'
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete='off'
                className='hidden'
                aria-hidden='true'
              />
            </label>
            <label className='flex flex-col'>
              <span className='font-medium mb-4'>Your Name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className='py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900'
                required
              />
            </label>
            <label className='flex flex-col'>
              <span className='font-medium mb-4'>Your email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder="Ex: abc@gmail.com"
                className='py-4 px-6 rounded-lg font-medium bg-gray-900'
                required
              />
            </label>
            <label className='flex flex-col'>
              <span className='font-medium mb-4'>Your Message</span>
              <textarea
                rows={7}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='Do you have anything to say?'
                className='py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900'
                required
              />
            </label>
            <button
              type='submit'
              className='py-3 px-8 rounded-xl outline-none w-fit font-bold shadow-md bg-gray-900 hover:bg-gray-800 transition-all duration-300'
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Contact;
