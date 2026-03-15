function Frame() {
  return (
    <div className="absolute bg-[#d9d9d9] content-stretch flex h-[59px] items-center justify-center left-[1244px] px-[35px] py-[22px] top-[114px] w-[152px]">
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="mb-0">github/docker</p>
        <p>link?</p>
      </div>
    </div>
  );
}

export default function Desktop() {
  return (
    <div className="bg-white relative size-full" data-name="Desktop - 2">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[321px] not-italic text-[20px] text-black top-[67px] whitespace-nowrap">App 1</p>
      <div className="absolute bg-[#d9d9d9] h-[1024px] left-0 top-0 w-[276px]" />
      <div className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-[40px] not-italic text-[12px] text-black top-[116px] whitespace-nowrap">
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
      <div className="absolute bg-[#d9d9d9] h-[57px] left-[321px] top-[116px] w-[770px]" />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[345px] not-italic text-[20px] text-black top-[133px] whitespace-nowrap">Deployment</p>
      <Frame />
      <div className="absolute bg-[#d9d9d9] h-[255px] left-[321px] top-[281px] w-[516px]" />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[321px] not-italic text-[20px] text-black top-[232px] whitespace-nowrap">Projects</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[882px] not-italic text-[20px] text-black top-[281px] whitespace-nowrap">Deployment</p>
    </div>
  );
}