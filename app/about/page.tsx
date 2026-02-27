import Image from "next/image"
const AboutPage = () => {
  return (
    <div>
      <h1>About Me</h1>
      <Image src="https://plus.unsplash.com/premium_photo-1771673065255-38a5555532d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNnx8fGVufDB8fHx8fA%3D%3D"
      alt="ProfilePic" width={601} height={400} />
    </div>
  )
}
export default AboutPage