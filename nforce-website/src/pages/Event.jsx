import Title from "../components/Title";
import image1 from "../assets/eventImages/clara/1.png";
import image2 from "../assets/eventImages/clara/2.png";
import image3 from "../assets/eventImages/clara/3.png";
import image4 from "../assets/eventImages/clara/4.png";

import image5 from "../assets/eventImages/superLoop/1.png";
import image6 from "../assets/eventImages/superLoop/2.png";
import image7 from "../assets/eventImages/superLoop/3.png";
import image8 from "../assets/eventImages/superLoop/4.png";

import image9 from "../assets/eventImages/daraz/WhatsApp Image 2024-06-24 at 09.33.37_19fac06a.png";
import image10 from "../assets/eventImages/daraz/WhatsApp Image 2024-06-24 at 09.33.37_a2bb48d4.png";
import image11 from "../assets/eventImages/daraz/WhatsApp Image 2024-06-24 at 09.33.38_40d93f12.png";
import image12 from "../assets/eventImages/daraz/WhatsApp Image 2024-06-24 at 09.33.38_c96372c3.png";

import image13 from "../assets/eventImages/unliver/1.png";
import image14 from "../assets/eventImages/unliver/2.png";
import image15 from "../assets/eventImages/unliver/3.png";
import image16 from "../assets/eventImages/unliver/4.png";

import image17 from "../assets/eventImages/union/1.png";
import image18 from "../assets/eventImages/union/2.png";
import image19 from "../assets/eventImages/union/3.png";
import image20 from "../assets/eventImages/union/4.png";

function Event() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-[50px]">

      <Title Heading="Past Events" />
      <div className="flex flex-col justify-stretch items-stretch pb-[40px]">
        <h1 className="text-[30px] font-bold pb-[20px]">CLARA' 24</h1>
        <h3 className="text-[20px] font-bold">
          CLARA' 24 announces the appointment of NFORCE Club office bearers for
          <br /> 2024, highlighting new leadership and future initiatives.
        </h3>
        <div className="grid grid-cols-2 gap-2 pt-[50px] mr-[200px]">
          <div>
            <img src={image1} alt="" />
          </div>
          <div>
            <img src={image2} alt="" />
          </div>
          <div>
            <img src={image3} alt="" />
          </div>
          <div>
            <img src={image4} alt="" />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-stretch items-stretch pb-[40px]">
        <h1 className="text-[30px] font-bold pb-[40px]">
          Superloop Oncampus Hiring
        </h1>
        <h3 className="text-[20px] font-bold pb-[20px]">
          Our NFORCE Club nailed it with the on-campus hiring event! 50 talented
          students rocked the interviews, and we are thrilled to announce that
          10 of them received on-the-spot offer letters.
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          This success showcases the immense impact we can make as a community.
          Thanks to everyone’s dedication, 10 lives have changed for the better,
          and their families will feel the positive ripple effect.
        </h3>
        <h3 className="text-[20px] font-bold">
          Let’s celebrate this achievement and continue to support each other as
          we pave the way for many more success stories to come!
        </h3>
        <div className="grid grid-cols-2 gap-2 pt-[50px] mr-[200px]">
          <div>
            <img src={image5} alt="" />
          </div>
          <div>
            <img src={image6} alt="" />
          </div>
          <div>
            <img src={image7} alt="" />
          </div>
          <div>
            <img src={image8} alt="" />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-stretch items-stretch pb-[40px]">
        <h1 className="text-[30px] font-bold pb-[40px]">Daraz work shop</h1>
        <h3 className="text-[20px] font-bold pb-[20px]">
          We are thrilled to announce the fantastic success of our recent Daraz
          E-Commerce event.🏆
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          Under the skillful guidance of the Department of NFORCE, students from
          four faculties came together to participated.
        </h3>
        <h3 className="text-[20px] font-bold">
          A huge round of applause to our dynamic participants from Daraz:
        </h3>
        <p className="font-bold">
          {" "}
          ✨Kaushal Mendis: Chief People Officer- Daraz(Alibaba Group)
        </p>
        <p className="font-bold"> ✨Shakir Ramzan:Team Lead, Seller Growth </p>
        <p className="font-bold">
          {" "}
          ✨Maria Akbarally:Public Policy Programmes Manager
        </p>
        <h3 className="text-[20px] font-bold">
          Their hard work, creativity, and dedication truly shone throughout the
          event!
        </h3>
        <h3 className="text-[20px] font-bold">
          Thank you to all the participants, organizers, and supporters for
          making this event a tremendous success.
        </h3>
        <div className="grid grid-cols-3 gap-2 pt-[50px] mr-[200px]">
          <div>
            <img src={image9} alt="" />
          </div>
          <div>
            <img src={image10} alt="" />
          </div>
          <div>
            <img src={image11} alt="" />
          </div>
          <div>
            <img src={image12} alt="" />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-stretch items-stretch pb-[40px]">
        <h1 className="text-[30px] font-bold pb-[40px]">
          Uniliver On campus Hiring
        </h1>
        <h3 className="text-[20px] font-bold pb-[20px]">
          Unilever On Campus Hiring: A Spectacular Success!
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          We're thrilled to announce that our on-campus hiring event, conducted
          by the Nforce unit of NSBM, was a smashing success! All faculty
          undergraduates faced the interviews with flying colors.
        </h3>
        <h3 className="text-[20px] font-bold">
          A huge thank you to Unilever for sharing these incredible
          opportunities with our talented undergraduates. We also extend our
          heartfelt gratitude to the dedicated Nforce club members and all
          participants for making this event such a triumph. Your passion,
          talent, and energy lit up the event.
        </h3>
        <div className="grid grid-cols-2 gap-2 pt-[50px] mr-[300px]">
          <div>
            <img src={image13} alt="" />
          </div>
          <div>
            <img src={image14} alt="" />
          </div>
          <div>
            <img src={image15} alt="" />
          </div>
          <div>
            <img src={image16} alt="" />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-stretch items-stretch pb-[40px]">
        <h1 className="text-[30px] font-bold pb-[40px]">
          Union Assurance On campus Hiring
        </h1>
        <h3 className="text-[20px] font-bold pb-[20px]">
          A huge shoutout to Union Assurance Smashing Sucsses
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          Your presence at NSBM Green University was truly inspiring!
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          You've unlocked incredible opportunities for our third-year and
          final-year IT students, setting them on a path to a bright and
          successful future. We extend our heartfelt gratitude your dedication
          to fostering young talent and supporting our students' professional
          growth .
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          We also apriciate to the dedicated Nforce club members and all
          participants for making this event such a triumph. Your passion,
          talent, and energy lit up the event
        </h3>
        <h3 className="text-[20px] font-bold pb-[20px]">
          We look forward to future collaborations!
        </h3>
        <div className="grid grid-cols-2 gap-2 pt-[50px] mr-[300px]">
          <div>
            <img src={image17} alt="" />
          </div>
          <div>
            <img src={image18} alt="" />
          </div>
          <div>
            <img src={image19} alt="" />
          </div>
          <div>
            <img src={image20} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Event;
