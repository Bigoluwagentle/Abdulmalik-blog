import "./Header.css";
import Photo from "../light.jpg";
function Header(){
    return(
        <div id="header">
            <header>
                <img src={Photo} alt="" />
                <div>
                    <a href="#">HOME</a>
                    <a href="#">BLOG</a>
                    <a href="#">PORTFOLIO</a>
                </div>
            </header>
            <main>
                <nav>
                    <h4>Hi, I'm Abdulmalik &#128075;</h4>
                    <p>I'm on a journey to become a fullstack web developer. I love building projects, trying out new coding techniques, and sharing what i learn along the way. When i'm not any desk, you will find me reading, thinking of what to build.</p>
                    <p>I started this blog to document my progress, keep myself accountable, and hopefully inspired anyone else who's learning to code. Welcome to my corner of the internet. and thanks for stopping by!</p>
                </nav>
                
                <div>
                    <h2>Latest Article &#128073;</h2>
                    <p>Balancing Hobbies and coding: How Hiking and Rock Climbing Help Me Stay Motivated</p>
                    <li>Febraury 18, 2023</li>
                    <p>Reading for Inspiration:5 Books That Shaped My Coding Journey</p>
                    <li>February 15, 2023</li>
                    <p>Overcoming Imposter Syndrome as a New Developer</p>
                    <li>February 10, 2023</li>
                    <p>Exploring the World of Responsible Design</p>
                    <li>February 4, 2023</li>
                    <p>My Favourite Dev Tools For productivity</p>
                    <li>January 29, 2023</li>
                </div>
                <footer>
                    <p>Made with &#128151; and peace</p>
                    <p>Design by Abdulmalik &#128079;</p>
                </footer>
            </main>
        </div>
    )
}
export default Header;