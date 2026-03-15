import imgRectangle9 from "figma:asset/ece298d0ec2c16f10310d45724b276a6035cb503.png";

function Frame() {
  return (
    <div className="absolute bg-[#d9d9d9] content-stretch flex h-[59px] items-center justify-center left-[1197px] px-[35px] py-[22px] rounded-[16px] top-[49px] w-[194px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[12px] whitespace-nowrap">github/docker link?</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <div className="h-[161px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[516px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[16px] rounded-tr-[16px] size-full" src={imgRectangle9} />
      </div>
      <div className="bg-[#d9d9d9] h-[94px] rounded-bl-[16px] rounded-br-[16px] shrink-0 w-[516px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[22px] not-italic text-[#32302f] text-[20px] top-[179px] whitespace-nowrap">Name</p>
    </div>
  );
}

function Group() {
  return (
    <div className="font-['Inter:Regular',sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] not-italic place-items-start relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">
      <p className="col-1 ml-0 mt-0 relative row-1">Deployment 1</p>
      <p className="col-1 ml-0 mt-[42px] relative row-1">localhost:1000</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[45px] items-start relative shrink-0 w-full">
      <Frame1 />
      <Group />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <div className="h-[161px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[516px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[16px] rounded-tr-[16px] size-full" src={imgRectangle9} />
      </div>
      <div className="bg-[#d9d9d9] h-[94px] rounded-bl-[16px] rounded-br-[16px] shrink-0 w-[516px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[22px] not-italic text-[#32302f] text-[20px] top-[179px] whitespace-nowrap">Name</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="font-['Inter:Regular',sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] not-italic place-items-start relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">
      <p className="col-1 ml-0 mt-0 relative row-1">Deployment 1</p>
      <p className="col-1 ml-0 mt-[42px] relative row-1">localhost:1000</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[45px] items-start relative shrink-0 w-full">
      <Frame2 />
      <Group1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <div className="h-[161px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[516px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[16px] rounded-tr-[16px] size-full" src={imgRectangle9} />
      </div>
      <div className="bg-[#d9d9d9] h-[94px] rounded-bl-[16px] rounded-br-[16px] shrink-0 w-[516px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[22px] not-italic text-[#32302f] text-[20px] top-[179px] whitespace-nowrap">Name</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="font-['Inter:Regular',sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] not-italic place-items-start relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">
      <p className="col-1 ml-0 mt-0 relative row-1">Deployment 1</p>
      <p className="col-1 ml-0 mt-[42px] relative row-1">localhost:1000</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[45px] items-start relative shrink-0 w-full">
      <Frame7 />
      <Group2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[56px] items-start left-[321px] top-[184px] w-[1070px]">
      <Frame3 />
      <Frame4 />
      <Frame6 />
    </div>
  );
}

export default function ViewDeploymentDetailsV() {
  return (
    <div className="bg-white relative size-full" data-name="View Deployment Details V1">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[321px] not-italic text-[#32302f] text-[20px] top-[67px] whitespace-nowrap">App 1 Deployments</p>
      <div className="absolute bg-[#d9d9d9] h-[1024px] left-0 top-0 w-[276px]" />
      <div className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-[40px] not-italic text-[#32302f] text-[12px] top-[116px] whitespace-nowrap">
        <ul className="list-disc mb-0">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[normal]">search</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[normal]">projects</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[normal]">deployment</span>
          </li>
          <li className="ms-[18px]">
            <span className="leading-[normal]">logs</span>
          </li>
        </ul>
        <p className="leading-[normal]">&nbsp;</p>
      </div>
      <Frame />
      <Frame5 />
      <div className="absolute h-0 left-[321px] top-[127.96px] w-[1070px]">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1070 2">
            <line id="Line 1" stroke="var(--stroke-0, #DCDCDC)" strokeWidth="2" x2="1070" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}