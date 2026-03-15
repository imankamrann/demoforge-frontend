import imgRectangle9 from "figma:asset/ece298d0ec2c16f10310d45724b276a6035cb503.png";
import imgScreenshot20260314At104226Pm1 from "figma:asset/432ab61884f605d9a6b9d7fe9a5dc53b93ff096c.png";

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

function Frame16() {
  return (
    <div className="content-stretch flex flex-col h-[199px] items-start justify-between relative shrink-0">
      <Group />
      <div className="h-[71.112px] relative shrink-0 w-[473px]" data-name="Screenshot 2026-03-14 at 10.42.26 PM 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-2.96%] max-w-none top-0 w-[102.96%]" src={imgScreenshot20260314At104226Pm1} />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex gap-[45px] items-center left-[321px] top-[184px] w-[1070px]">
      <Frame />
      <Frame16 />
    </div>
  );
}

function Group1() {
  return (
    <div className="h-[13px] relative shrink-0 w-[9px]">
      <div className="absolute inset-[-10.22%_-4.11%_0_-4.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.73964 14.3287">
          <g id="Group 2">
            <line id="Line 2" stroke="var(--stroke-0, #32302F)" strokeWidth="2" transform="matrix(0.747409 -0.664364 0.747409 0.664364 1.49482 14.3287)" x2="10.5364" y1="-1" y2="-1" />
            <line id="Line 3" stroke="var(--stroke-0, #32302F)" strokeWidth="2" transform="matrix(0.747409 0.664364 -0.747409 0.664364 0.369819 1.32873)" x2="10.5364" y1="-1" y2="-1" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[20px] h-[76px] items-center px-[20px] relative shrink-0 w-[1070px]">
      <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-solid inset-0 pointer-events-none" />
      <Group1 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Deployment Settings</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">ENV KEY</p>
      <p className="relative shrink-0 text-[#32302f]">VALUE</p>
    </div>
  );
}

function Frame8() {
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

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[14px] items-start leading-[normal] left-[20px] not-italic overflow-clip text-[20px] top-[89px] w-[179px] whitespace-nowrap">
      <Frame5 />
      <Frame6 />
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute bg-[#ebebeb] content-stretch flex flex-col gap-[10px] h-[241px] items-start left-[321px] overflow-clip pb-[25px] pr-[821px] rounded-[16px] top-[473px] w-[1070px]">
      <Frame2 />
      <Frame7 />
    </div>
  );
}

function Group2() {
  return (
    <div className="h-[13px] relative shrink-0 w-[9px]">
      <div className="absolute inset-[-10.22%_-4.11%_0_-4.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.73964 14.3287">
          <g id="Group 2">
            <line id="Line 2" stroke="var(--stroke-0, #32302F)" strokeWidth="2" transform="matrix(0.747409 -0.664364 0.747409 0.664364 1.49482 14.3287)" x2="10.5364" y1="-1" y2="-1" />
            <line id="Line 3" stroke="var(--stroke-0, #32302F)" strokeWidth="2" transform="matrix(0.747409 0.664364 -0.747409 0.664364 0.369819 1.32873)" x2="10.5364" y1="-1" y2="-1" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[20px] h-[76px] items-center px-[20px] relative shrink-0 w-[1070px]">
      <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-solid inset-0 pointer-events-none" />
      <Group2 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#32302f] text-[20px] whitespace-nowrap">Agent Logs</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">12:31:02.336</p>
      <p className="relative shrink-0 text-black">Deploying outputs...</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">12:31:02.336</p>
      <p className="relative shrink-0 text-black">Deployment completed</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">12:31:02.336</p>
      <p className="relative shrink-0 text-black">Created build cache: 13s</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">12:31:02.336</p>
      <p className="relative shrink-0 text-black">Uploading build cache [184.80 MB]</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0 w-full">
      <p className="relative shrink-0 text-[#8f8d8d]">12:31:02.336</p>
      <p className="relative shrink-0 text-black">Uploading build cache [184.80 MB]</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[16px] items-start leading-[normal] left-[20px] not-italic text-[20px] top-[89px] w-[348px] whitespace-nowrap">
      <Frame12 />
      <Frame13 />
      <Frame14 />
      <Frame15 />
      <Frame17 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute bg-[#ebebeb] content-stretch flex flex-col gap-[10px] h-[224px] items-start left-[321px] overflow-clip pb-[25px] pr-[821px] rounded-[16px] top-[782px] w-[1070px]">
      <Frame3 />
      <Frame11 />
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-white relative size-full" data-name="Desktop - 4">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[321px] not-italic text-[#32302f] text-[20px] top-[67px] whitespace-nowrap">Deployment 1</p>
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
      <Frame4 />
      <Frame10 />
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
    </div>
  );
}