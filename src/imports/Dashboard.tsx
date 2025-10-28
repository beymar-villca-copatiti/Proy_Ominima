import svgPaths from "./svg-7bqi24odst";

function LineChartUp03() {
  return (
    <div className="relative size-full" data-name="line-chart-up-03">
      <div className="absolute inset-[12.5%]" data-name="Icon">
        <div className="absolute inset-[-5.56%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 20 20"
          >
            <path
              d={svgPaths.p3dc71800}
              id="Icon"
              stroke="var(--stroke-0, #F15FF9)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ChevronLeft() {
  return (
    <div className="relative shrink-0 size-6" data-name="chevron-left">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="chevron-left">
          <path
            d="M15 18L9 12L15 6"
            id="Icon"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1522851622() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 font-['Inter:Medium',_sans-serif] font-medium grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#ffffff] text-[20px] text-left">
        <p className="block leading-[24px]">Shareleads.</p>
      </div>
      <ChevronLeft />
    </div>
  );
}

function BarLineChart() {
  return (
    <div className="relative shrink-0 size-6" data-name="bar-line-chart">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="bar-line-chart">
          <path
            d={svgPaths.p3bc31700}
            id="Icon"
            stroke="var(--stroke-0, #F15FF9)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-3 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Content"
    >
      <BarLineChart />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap">
        <p className="block leading-[24px] whitespace-pre">Dashboard</p>
      </div>
    </div>
  );
}

function NavItemBase() {
  return (
    <div
      className="bg-[#242d3c] relative rounded-md shrink-0 w-full"
      data-name="_Nav item base"
    >
      <div className="flex flex-row items-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start px-3 py-2 relative w-full">
          <Content />
        </div>
      </div>
    </div>
  );
}

function UserSquare() {
  return (
    <div className="relative shrink-0 size-6" data-name="user-square">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="user-square">
          <path
            d={svgPaths.p252ba900}
            id="Icon"
            stroke="var(--stroke-0, #8D8D8D)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Content1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-3 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Content"
    >
      <UserSquare />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] text-left text-nowrap">
        <p className="block leading-[24px] whitespace-pre">Utilisateurs</p>
      </div>
    </div>
  );
}

function NavItemBase1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-start overflow-clip px-3 py-2 relative rounded-md shrink-0 w-[228px]"
      data-name="_Nav item base"
    >
      <Content1 />
    </div>
  );
}

function NotificationText() {
  return (
    <div className="relative shrink-0 size-6" data-name="notification-text">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="notification-text">
          <path
            d={svgPaths.pd527c00}
            id="Icon"
            stroke="var(--stroke-0, #8D8D8D)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Content2() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-3 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Content"
    >
      <NotificationText />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] text-left text-nowrap">
        <p className="block leading-[24px] whitespace-pre">Missions</p>
      </div>
    </div>
  );
}

function NavItemBase2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-start overflow-clip px-3 py-2 relative rounded-md shrink-0 w-[228px]"
      data-name="_Nav item base"
    >
      <Content2 />
    </div>
  );
}

function Star() {
  return (
    <div className="relative shrink-0 size-6" data-name="Star">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Star">
          <path
            d={svgPaths.p3fae2d80}
            fill="var(--fill-0, #8D8D8D)"
            id="Vector"
          />
          <path
            d={svgPaths.p25600e00}
            fill="var(--fill-0, #8D8D8D)"
            id="Vector_2"
          />
        </g>
      </svg>
    </div>
  );
}

function Content3() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-3 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Content"
    >
      <Star />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] text-left text-nowrap">
        <p className="block leading-[24px] whitespace-pre">Avis</p>
      </div>
    </div>
  );
}

function NavItemBase3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-start overflow-clip px-3 py-2 relative rounded-md shrink-0 w-[228px]"
      data-name="_Nav item base"
    >
      <Content3 />
    </div>
  );
}

function Navigation() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Navigation"
    >
      <NavItemBase />
      <NavItemBase1 />
      <NavItemBase2 />
      <NavItemBase3 />
    </div>
  );
}

function Content4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-0 pt-9 px-4 relative w-full">
          <Frame1522851622 />
          <Navigation />
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start leading-[0] min-h-px min-w-px not-italic p-0 relative shrink-0 text-[#ffffff] text-[14px] text-left"
      data-name="Text"
    >
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold relative shrink-0 w-full">
        <p className="block leading-[20px]">Maxime</p>
      </div>
      <div className="font-['Inter:Regular',_sans-serif] font-normal relative shrink-0 w-full">
        <p className="block leading-[20px]">maxime@ominima.com</p>
      </div>
    </div>
  );
}

function LogOut01() {
  return (
    <div className="relative shrink-0 size-5" data-name="log-out-01">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="log-out-01">
          <path
            d={svgPaths.p2f81c180}
            id="Icon"
            stroke="var(--stroke-0, #52DCBA)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
      </svg>
    </div>
  );
}

function ButtonsButton() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row gap-2 items-center justify-center overflow-clip p-[8px] right-3 rounded-lg top-[-8px]"
      data-name="Buttons/Button"
    >
      <LogOut01 />
    </div>
  );
}

function Account() {
  return (
    <div className="relative shrink-0 w-full" data-name="Account">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-[47px] items-start justify-start pb-6 pl-5 pr-12 pt-0 relative w-full">
          <Text />
          <ButtonsButton />
        </div>
      </div>
    </div>
  );
}

function SubNav() {
  return (
    <div
      className="basis-0 bg-[#344054] box-border content-stretch flex flex-col grow h-full items-start justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="Sub nav"
    >
      <Content4 />
      <Account />
    </div>
  );
}

function SidebarMenu() {
  return (
    <div
      className="bg-[#344054] box-border content-stretch flex flex-row items-start justify-start overflow-clip p-0 relative self-stretch shrink-0 w-[260px]"
      data-name="Sidebar menu"
    >
      <SubNav />
    </div>
  );
}

function TextAndSupportingText() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-1 grow items-start justify-start leading-[0] min-h-px min-w-80 not-italic p-0 relative shrink-0 text-left"
      data-name="Text and supporting text"
    >
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold relative shrink-0 text-[#101828] text-[30px] w-full">
        <p className="block leading-[38px]">Bienvenue, Maxime</p>
      </div>
      <div className="font-['Inter:Regular',_sans-serif] font-normal relative shrink-0 text-[#475467] text-[16px] w-full">
        <p className="block leading-[24px]">{`Résumé de toutes les missions et de l'activité en cours.`}</p>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-4 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Content"
    >
      <TextAndSupportingText />
    </div>
  );
}

function PageHeader() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Page header"
    >
      <Content5 />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start px-8 py-0 relative w-full">
          <PageHeader />
        </div>
      </div>
    </div>
  );
}

function ButtonGroupBase() {
  return (
    <div
      className="bg-gray-50 box-border content-stretch flex flex-row gap-2 items-center justify-center min-h-10 order-9 px-4 py-2 relative shrink-0"
      data-name="_Button group base"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d0d5dd] border-solid inset-[-0.5px] pointer-events-none"
      />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#182230] text-[14px] text-left text-nowrap">
        <p className="block leading-[20px] whitespace-pre">12 Mois</p>
      </div>
    </div>
  );
}

function ButtonGroupBase1() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2 items-center justify-center min-h-10 order-8 px-4 py-2 relative shrink-0"
      data-name="_Button group base"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d0d5dd] border-solid inset-[-0.5px] pointer-events-none"
      />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#344054] text-[14px] text-left text-nowrap">
        <p className="block leading-[20px] whitespace-pre">30 Jours</p>
      </div>
    </div>
  );
}

function ButtonGroupBase2() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2 items-center justify-center min-h-10 order-7 px-4 py-2 relative shrink-0"
      data-name="_Button group base"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d0d5dd] border-solid inset-[-0.5px] pointer-events-none"
      />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#344054] text-[14px] text-left text-nowrap">
        <p className="block leading-[20px] whitespace-pre">7 Jours</p>
      </div>
    </div>
  );
}

function ButtonGroupBase3() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2 items-center justify-center min-h-10 order-1 px-4 py-2 relative shrink-0"
      data-name="_Button group base"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#d0d5dd] border-solid inset-[-0.5px] pointer-events-none"
      />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#344054] text-[14px] text-left text-nowrap">
        <p className="block leading-[20px] whitespace-pre">24 Heures</p>
      </div>
    </div>
  );
}

function ButtonGroup() {
  return (
    <div
      className="box-border content-stretch flex flex-row-reverse h-10 items-start justify-start overflow-clip px-8 py-0 relative rounded-lg shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] shrink-0 w-[1116px]"
      data-name="Button group"
    >
      <ButtonGroupBase />
      <ButtonGroupBase1 />
      <ButtonGroupBase2 />
      <ButtonGroupBase3 />
      <div className="absolute inset-0 pointer-events-none shadow-[0px_0px_0px_1px_inset_rgba(16,24,40,0.18),0px_-2px_0px_0px_inset_rgba(16,24,40,0.05)]" />
    </div>
  );
}

function HeaderSection() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 items-start justify-start order-3 p-0 relative shrink-0 w-full"
      data-name="Header section"
    >
      <Container />
      <ButtonGroup />
    </div>
  );
}

function Frame1522851608() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div
        className="overflow-clip relative shrink-0 size-6"
        data-name="line-chart-up-03"
      >
        <LineChartUp03 />
      </div>
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#101828] text-[16px] text-left text-nowrap tracking-[-0.176px]">
        <p className="adjustLetterSpacing block leading-[1.5] whitespace-pre">
          Taux de conversion global
        </p>
      </div>
    </div>
  );
}

function NumberAndBadge() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Number and badge"
    >
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[30px] text-left w-full">
        <p className="block leading-[38px]">110 %</p>
      </div>
    </div>
  );
}

function NumberAndChart() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Number and chart"
    >
      <NumberAndBadge />
    </div>
  );
}

function MetricItem() {
  return (
    <div
      className="bg-[#ffffff] h-[178px] relative rounded-xl shrink-0 w-full"
      data-name="Metric item"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#e4e7ec] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 h-[178px] items-start justify-start p-[24px] relative w-full">
          <Frame1522851608 />
          <NumberAndChart />
        </div>
      </div>
    </div>
  );
}

function Frame1522851606() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="h-[19.5px] relative shrink-0 w-[17px]" data-name="Vector">
        <div className="absolute inset-[-5.13%_-5.88%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 19 22"
          >
            <path
              d={svgPaths.p3fe8600}
              id="Vector"
              stroke="var(--stroke-0, #F15FF9)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[16px] text-left text-nowrap">
        <p className="block leading-[24px] whitespace-pre">
          Nombre de Utilisateurs Actifs
        </p>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-center justify-start p-0 relative shrink-0"
      data-name="Content"
    >
      <div className="relative shrink-0 text-[#101828] text-[30px]">
        <p className="block leading-[38px] text-nowrap whitespace-pre">220</p>
      </div>
      <div className="relative shrink-0 text-[#344054] text-[14px]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Actifs Utilisateurs
        </p>
      </div>
    </div>
  );
}

function Frame1522851633() {
  return (
    <div className="box-border content-stretch flex flex-row font-['Inter:Semi_Bold',_sans-serif] font-semibold items-center justify-between leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-full">
      <Content6 />
      <div className="relative shrink-0 text-[#a6a6a6] text-[14px]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          500 declaratives Utilisateurs
        </p>
      </div>
    </div>
  );
}

function NumberAndBadge1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Number and badge"
    >
      <Frame1522851633 />
    </div>
  );
}

function NumberAndChart1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Number and chart"
    >
      <NumberAndBadge1 />
    </div>
  );
}

function PieChart() {
  return (
    <div className="relative shrink-0 size-40" data-name="_Pie chart">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 160 160"
      >
        <g id="_Pie chart">
          <circle
            cx="80"
            cy="80"
            fill="var(--fill-0, #035FD1)"
            id="Background"
            r="80"
          />
          <path
            d={svgPaths.p2e642ce0}
            fill="var(--fill-0, #79AAE8)"
            id="Series 1"
          />
          <path
            d={svgPaths.pbfbfe80}
            fill="var(--fill-0, #00285A)"
            id="Series 2"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1167() {
  return <div className="bg-[#79aae8] h-3 shrink-0 w-[33px]" />;
}

function Frame1522851627() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[11px] items-center justify-start p-0 relative shrink-0 w-full">
      <Frame1167 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#00285a] text-[12px] text-left w-[64.522px]">
        <p className="block leading-[18px]">Provideurs</p>
      </div>
    </div>
  );
}

function Frame1168() {
  return <div className="bg-[#035fd1] h-3 shrink-0 w-[33px]" />;
}

function Frame1522851630() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[11px] items-center justify-start p-0 relative shrink-0 w-full">
      <Frame1168 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#00285a] text-[12px] text-left w-[64.522px]">
        <p className="block leading-[18px]">Exécuteurs</p>
      </div>
    </div>
  );
}

function Frame1169() {
  return <div className="bg-[#00285a] h-3 shrink-0 w-[33px]" />;
}

function Frame1522851631() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[11px] items-center justify-start p-0 relative shrink-0 w-full">
      <Frame1169 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#00285a] text-[12px] text-left w-[64.522px]">
        <p className="block leading-[18px]">Mixtes</p>
      </div>
    </div>
  );
}

function Frame1135() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[11px] items-start justify-center p-0 relative self-stretch shrink-0">
      <Frame1522851627 />
      <Frame1522851630 />
      <Frame1522851631 />
    </div>
  );
}

function Frame1522851626() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-start justify-center p-0 relative shrink-0 w-full">
      <PieChart />
      <Frame1135 />
    </div>
  );
}

function MetricItem1() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-xl self-stretch shrink-0"
      data-name="Metric item"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#e4e7ec] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]"
      />
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-center justify-start p-[24px] relative size-full">
          <Frame1522851606 />
          <NumberAndChart1 />
          <Frame1522851626 />
        </div>
      </div>
    </div>
  );
}

function NotificationText1() {
  return (
    <div className="relative shrink-0 size-6" data-name="notification-text">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="notification-text">
          <path
            d={svgPaths.pd527c00}
            id="Icon"
            stroke="var(--stroke-0, #F15FF9)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1522851607() {
  return (
    <div className="box-border content-stretch flex flex-row gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <NotificationText1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[16px] text-left text-nowrap">
        <p className="block leading-[24px] whitespace-pre">
          Nombre de Missions par statut
        </p>
      </div>
    </div>
  );
}

function NumberAndBadge2() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-[39px] grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Number and badge"
    >
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[30px] text-left w-full">
        <p className="block leading-[38px]">220</p>
      </div>
    </div>
  );
}

function NumberAndChart2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-4 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Number and chart"
    >
      <NumberAndBadge2 />
    </div>
  );
}

function Frame1522851632() {
  return (
    <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1522851607 />
      <NumberAndChart2 />
    </div>
  );
}

function PieChart1() {
  return (
    <div className="relative shrink-0 size-40" data-name="_Pie chart">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 160 160"
      >
        <g id="_Pie chart">
          <circle
            cx="80"
            cy="80"
            fill="var(--fill-0, #FCCEFF)"
            id="Background"
            r="80"
          />
          <path
            d={svgPaths.p2e642ce0}
            fill="var(--fill-0, #FFA8F9)"
            id="Series 1"
          />
          <path
            d={svgPaths.pbfbfe80}
            fill="var(--fill-0, #F15FF9)"
            id="Series 2"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1170() {
  return <div className="bg-[#ffa8f9] h-3 shrink-0 w-[33px]" />;
}

function Frame1522851628() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[11px] items-center justify-start p-0 relative shrink-0 w-full">
      <Frame1170 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#00285a] text-[12px] text-left w-[64.522px]">
        <p className="block leading-[18px]">Actives</p>
      </div>
    </div>
  );
}

function Frame1171() {
  return <div className="bg-[#fcceff] h-3 shrink-0 w-[33px]" />;
}

function Frame1522851634() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[11px] items-center justify-start p-0 relative shrink-0 w-full">
      <Frame1171 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#00285a] text-[12px] text-left w-[64.522px]">
        <p className="block leading-[18px]">En Cours</p>
      </div>
    </div>
  );
}

function Frame1172() {
  return <div className="bg-[#f15ff9] h-3 shrink-0 w-[33px]" />;
}

function Frame1522851635() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[11px] items-center justify-start p-0 relative shrink-0 w-full">
      <Frame1172 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#00285a] text-[12px] text-left w-[64.522px]">
        <p className="block leading-[18px]">Terminéés</p>
      </div>
    </div>
  );
}

function Frame1136() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[11px] h-full items-start justify-center p-0 relative shrink-0">
      <Frame1522851628 />
      <Frame1522851634 />
      <Frame1522851635 />
    </div>
  );
}

function Frame1522851629() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-center justify-center p-0 relative shrink-0 w-full">
      <PieChart1 />
      <div className="flex flex-row items-center self-stretch">
        <Frame1136 />
      </div>
    </div>
  );
}

function MetricItem2() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-xl shrink-0"
      data-name="Metric item"
    >
      <div
        aria-hidden="true"
        className="absolute border border-[#e4e7ec] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[39px] items-start justify-start p-[24px] relative w-full">
          <Frame1522851632 />
          <Frame1522851629 />
        </div>
      </div>
    </div>
  );
}

function MetricGroup() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-6 grow items-start justify-start min-h-px min-w-80 p-0 relative shrink-0"
      data-name="Metric group"
    >
      <MetricItem1 />
      <MetricItem2 />
    </div>
  );
}

function Container1() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-6 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Container"
    >
      <MetricGroup />
    </div>
  );
}

function Section() {
  return (
    <div className="order-2 relative shrink-0 w-full" data-name="Section">
      <div className="flex flex-col justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center px-8 py-0 relative w-full">
          <MetricItem />
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function NumberAnd() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-0.5 items-start justify-start p-0 relative shrink-0"
      data-name="Number and $"
    >
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[36px] text-left text-nowrap tracking-[-0.72px]">
        <p className="adjustLetterSpacing block leading-[44px] whitespace-pre">
          18 880 €
        </p>
      </div>
    </div>
  );
}

function TrendUp01() {
  return (
    <div className="relative shrink-0 size-5" data-name="trend-up-01">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_1_6063)" id="trend-up-01">
          <path
            d={svgPaths.p1684b280}
            id="Icon"
            stroke="var(--stroke-0, #17B26A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_6063">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Change() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-center p-0 relative shrink-0"
      data-name="_Change"
    >
      <TrendUp01 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#067647] text-[14px] text-center text-nowrap">
        <p className="block leading-[20px] whitespace-pre">7.4%</p>
      </div>
    </div>
  );
}

function NumberAndBadge3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Number and badge"
    >
      <NumberAnd />
      <Change />
    </div>
  );
}

function HeadingAndNumber() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0"
      data-name="Heading and number"
    >
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#475467] text-[14px] text-left w-full">
        <p className="block leading-[20px]">MRR</p>
      </div>
      <NumberAndBadge3 />
    </div>
  );
}

function YAxisLine() {
  return (
    <div className="h-[22px] relative shrink-0 w-full" data-name="_Y-axis line">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 599 22"
      >
        <g id="_Y-axis line">
          <line
            id="Divider"
            stroke="var(--stroke-0, #F2F4F7)"
            strokeLinecap="round"
            x1="0.5"
            x2="598.5"
            y1="10.5"
            y2="10.5"
          />
        </g>
      </svg>
    </div>
  );
}

function YAxisLine1() {
  return (
    <div className="h-[17px] relative shrink-0 w-full" data-name="_Y-axis line">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 599 17"
      >
        <g id="_Y-axis line">
          <line
            id="Divider"
            stroke="var(--stroke-0, #F2F4F7)"
            strokeLinecap="round"
            x1="0.5"
            x2="598.5"
            y1="8"
            y2="8"
          />
        </g>
      </svg>
    </div>
  );
}

function YAxis() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0 w-full"
      data-name="_Y-axis"
    >
      <YAxisLine />
      {[...Array(5).keys()].map((_, i) => (
        <YAxisLine1 key={i} />
      ))}
    </div>
  );
}

function XAxis() {
  return (
    <div className="relative shrink-0 w-full" data-name="_X-axis">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row font-['Inter:Regular',_sans-serif] font-normal items-center justify-between leading-[0] not-italic px-6 py-0 relative text-[#475467] text-[12px] text-center text-nowrap w-full">
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Jan
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Feb
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Mar
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Apr
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              May
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Jun
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Jul
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Aug
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Sep
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Oct
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Nov
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="block leading-[18px] text-nowrap whitespace-pre">
              Dec
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Series1() {
  return (
    <div
      className="absolute h-[167px] left-0 right-0 top-[46px]"
      data-name="Series 1"
    >
      <div className="absolute bottom-0 left-[-0.17%] right-[-0.17%] top-0">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 601 167"
        >
          <g id="Series 1">
            <g id="Background">
              <mask
                height="167"
                id="mask0_1_6048"
                maskUnits="userSpaceOnUse"
                style={{ maskType: "alpha" }}
                width="599"
                x="1"
                y="0"
              >
                <g id="Mask">
                  <rect
                    fill="url(#paint0_linear_1_6048)"
                    height="167"
                    transform="translate(1)"
                    width="599"
                  />
                </g>
              </mask>
              <g mask="url(#mask0_1_6048)">
                <path
                  d={svgPaths.p6ac4900}
                  fill="var(--fill-0, #F15FF9)"
                  id="Color"
                  opacity="0.1"
                />
              </g>
            </g>
            <path
              d={svgPaths.p34d6680}
              id="Line"
              stroke="var(--stroke-0, #F15FF9)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </g>
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="paint0_linear_1_6048"
              x1="299.5"
              x2="299.5"
              y1="0"
              y2="167"
            >
              <stop />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function ChartData() {
  return (
    <div
      className="h-[213px] relative shrink-0 w-[599px]"
      data-name="_Chart data"
    >
      <Series1 />
    </div>
  );
}

function Content7() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Content"
    >
      <YAxis />
      <XAxis />
      <ChartData />
    </div>
  );
}

function Axis() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row gap-1 inset-0 items-start justify-start p-0"
      data-name="Axis"
    >
      <Content7 />
    </div>
  );
}

function LineAndBarChart() {
  return (
    <div
      className="basis-0 grow h-60 min-h-px min-w-[560px] relative shrink-0"
      data-name="Line and bar chart"
    >
      <Axis />
    </div>
  );
}

function HeadingAndChart() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-8 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Heading and chart"
    >
      <HeadingAndNumber />
      <LineAndBarChart />
    </div>
  );
}

function TrendUp2() {
  return (
    <div className="relative shrink-0 size-5" data-name="trend-up-01">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_1_6063)" id="trend-up-01">
          <path
            d={svgPaths.p1684b280}
            id="Icon"
            stroke="var(--stroke-0, #17B26A)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_6063">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Change1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-center p-0 relative shrink-0"
      data-name="_Change"
    >
      <TrendUp2 />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#067647] text-[14px] text-center text-nowrap">
        <p className="block leading-[20px] whitespace-pre">9.2%</p>
      </div>
    </div>
  );
}

function Frame1522851600() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-end justify-start p-0 relative shrink-0">
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[30px] text-left text-nowrap">
        <p className="block leading-[38px] whitespace-pre">3</p>
      </div>
      <Change1 />
    </div>
  );
}

function Change2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-center p-0 relative shrink-0"
      data-name="_Change"
    >
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#067647] text-[14px] text-center text-nowrap">
        <p className="block leading-[20px] whitespace-pre">Moyenne</p>
      </div>
    </div>
  );
}

function NumberAndBadge4() {
  return (
    <div
      className="box-border content-stretch flex flex-row items-end justify-between p-0 relative shrink-0 w-full"
      data-name="Number and badge"
    >
      <Frame1522851600 />
      <Change2 />
    </div>
  );
}

function HeadingAndNumber1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Heading and number"
    >
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#475467] text-[14px] text-left w-full">
        <p className="block leading-[20px]"># Candidats par mission</p>
      </div>
      <NumberAndBadge4 />
    </div>
  );
}

function Change3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-center p-0 relative shrink-0"
      data-name="_Change"
    >
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#067647] text-[14px] text-center text-nowrap">
        <p className="block leading-[20px] whitespace-pre">Jours</p>
      </div>
    </div>
  );
}

function Frame1522851601() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0">
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#101828] text-[30px] text-left text-nowrap">
        <p className="block leading-[38px] whitespace-pre">3</p>
      </div>
      <Change3 />
    </div>
  );
}

function NumberAndBadge5() {
  return (
    <div
      className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full"
      data-name="Number and badge"
    >
      <Frame1522851601 />
    </div>
  );
}

function HeadingAndNumber2() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Heading and number"
    >
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#475467] text-[14px] text-left w-full">
        <p className="block leading-[20px]">
          Temps moyen de complétion des missions
        </p>
      </div>
      <NumberAndBadge5 />
    </div>
  );
}

function Metrics() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative shrink-0 w-60"
      data-name="Metrics"
    >
      <HeadingAndNumber1 />
      <HeadingAndNumber2 />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-8 items-start justify-start px-8 py-0 relative w-full">
          <HeadingAndChart />
          <Metrics />
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 items-start justify-start order-1 p-0 relative shrink-0 w-full"
      data-name="Section"
    >
      <Container2 />
    </div>
  );
}

function Main() {
  return (
    <div
      className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-col-reverse gap-8 grow items-start justify-start min-h-px min-w-px overflow-clip pb-12 pt-8 px-0 relative shrink-0"
      data-name="Main"
    >
      <HeaderSection />
      <Section />
      <Section1 />
    </div>
  );
}

export default function Dashboard() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row items-start justify-start p-0 relative size-full"
      data-name="Dashboard"
    >
      <SidebarMenu />
      <Main />
    </div>
  );
}