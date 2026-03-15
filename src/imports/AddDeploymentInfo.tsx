import svgPaths from "./svg-y09knrh9b9";
import imgRectangle9 from "figma:asset/ece298d0ec2c16f10310d45724b276a6035cb503.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <div className="h-[255px] pointer-events-none relative rounded-[16px] shrink-0 w-[516px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[16px] size-full" src={imgRectangle9} />
        <div aria-hidden="true" className="absolute border-2 border-[#ddd] border-solid inset-0 rounded-[16px]" />
      </div>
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

function Frame1() {
  return (
    <div className="absolute content-stretch flex gap-[45px] items-start left-[321px] top-[184px] w-[1070px]">
      <Frame />
      <Group />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[20px] h-[76px] items-center px-[20px] relative shrink-0 w-[1070px]">
      <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[22px]" data-name="Subtract">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path clipRule="evenodd" d={svgPaths.p1d606e80} fill="var(--fill-0, #BF3722)" fillRule="evenodd" id="Subtract" />
        </svg>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Deployment Settings</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#32302f]">ENV KEY</p>
      <p className="relative shrink-0 text-[#8f8d8d]">VALUE</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[14px] items-start leading-[normal] left-[20px] not-italic overflow-clip text-[20px] top-[89px] w-[179px] whitespace-nowrap">
      <Frame6 />
      <Frame7 />
      <Frame9 />
      <Frame10 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#ebebeb] h-[127px] relative rounded-[16px] shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start pb-[25px] pr-[821px] relative size-full">
          <Frame2 />
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[20px] h-[76px] items-center px-[20px] relative shrink-0 w-[1070px]">
      <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[22px]" data-name="Subtract">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path clipRule="evenodd" d={svgPaths.p1d606e80} fill="var(--fill-0, #BF3722)" fillRule="evenodd" id="Subtract" />
        </svg>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Agent Settings</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[73px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Goal</p>
      <div className="flex h-[25px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[25px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 2">
                <line id="Line 5" stroke="var(--stroke-0, #DDDDDD)" strokeWidth="2" x2="25" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <Frame15 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8f8d8d] text-[20px] whitespace-nowrap">Eg. dfsdfdfds</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[73px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Init</p>
      <div className="flex h-[25px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[25px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 2">
                <line id="Line 5" stroke="var(--stroke-0, #DDDDDD)" strokeWidth="2" x2="25" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[31px] items-center relative shrink-0 w-full">
      <Frame17 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8f8d8d] text-[20px] whitespace-nowrap">Eg. dfsdfdfds</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[30px] items-center leading-[normal] not-italic relative shrink-0 text-[20px] w-full whitespace-nowrap">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[30px] items-center leading-[normal] not-italic relative shrink-0 text-[20px] w-full whitespace-nowrap">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14px] items-start left-[20px] overflow-clip top-[89px] w-[231px]">
      <Frame14 />
      <Frame16 />
      <Frame18 />
      <Frame19 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col gap-[10px] h-[165px] items-start overflow-clip pb-[25px] pr-[821px] relative rounded-[16px] shrink-0 w-[1070px]">
      <Frame3 />
      <Frame13 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[20px] h-[76px] items-center px-[20px] relative shrink-0 w-[1070px]">
      <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[22px]" data-name="Subtract">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path clipRule="evenodd" d={svgPaths.p1d606e80} fill="var(--fill-0, #BF3722)" fillRule="evenodd" id="Subtract" />
        </svg>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Configuration File</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[20px] overflow-clip top-[89px]">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">{`{ manifest.json stuff}`}</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#ebebeb] h-[127px] relative rounded-[16px] shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start pb-[25px] pr-[821px] relative size-full">
          <Frame4 />
          <Frame21 />
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[44px] items-start left-[321px] top-[502px] w-[1070px]">
      <Frame5 />
      <Frame11 />
      <Frame20 />
    </div>
  );
}

export default function AddDeploymentInfo() {
  return (
    <div className="bg-white relative size-full" data-name="Add deployment info">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[321px] not-italic text-[#32302f] text-[20px] top-[67px] whitespace-nowrap">New Deployment 1</p>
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
      <Frame1 />
      <div className="absolute h-0 left-[321px] top-[127.96px] w-[1070px]">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1070 2">
            <line id="Line 1" stroke="var(--stroke-0, #DCDCDC)" strokeWidth="2" x2="1070" y1="1" y2="1" />
          </svg>
        </div>
      </div>
      <Frame12 />
      <div className="absolute flex h-[109px] items-center justify-center left-[1378px] top-[870px] w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[109px]">
            <div className="absolute inset-[-6px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 109 6">
                <line id="Line 4" stroke="var(--stroke-0, #DCDCDC)" strokeLinecap="round" strokeWidth="6" x1="3" x2="106" y1="3" y2="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[25px] items-center justify-center left-[438px] top-[590px] w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[25px]">
            <div className="absolute inset-[-2px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 2">
                <line id="Line 5" stroke="var(--stroke-0, #DDDDDD)" strokeWidth="2" x2="25" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#ebebeb] h-[53px] left-[1274px] rounded-[16px] top-[52px] w-[117px]" />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[1311px] not-italic text-[20px] text-black top-[67px] whitespace-nowrap">Save</p>
    </div>
  );
}