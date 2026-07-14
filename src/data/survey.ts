import { SurveyCategory } from '../types';

export const surveyData: SurveyCategory[] = [
  {
    category: "공연 준비",
    questions: [
      { id: "Q1", text: "티켓 예매 과정 및 결제 시스템은 편리했습니까?", type: "rating" },
      { id: "Q2", text: "공연 관련 정보(시놉시스, 캐스팅, 할인 혜택 등)는 사전에 충분히 제공되었습니까?", type: "rating" },
      { id: "Q3", text: "공연장 위치 및 대중교통 이용 안내는 명확하게 전달되었습니까?", type: "rating" },
      { id: "Q4", text: "현장 매표소(티켓 수령 및 현장 발권) 운영은 신속하고 체계적이었습니까?", type: "rating" }
    ]
  },
  {
    category: "공연 내용",
    questions: [
      { id: "Q5", text: "공연의 전반적인 완성도 및 예술적 수준에 대해 만족하십니까?", type: "rating" },
      { id: "Q6", text: "출연 배우 및 아티스트의 연기력/가창력/연주에 대해 만족하십니까?", type: "rating" },
      { id: "Q7", text: "무대 디자인, 세트, 소품 등 시각적인 연출은 만족스러웠습니까?", type: "rating" },
      { id: "Q8", text: "음향(음량, 균형, 가사 전달력 등) 및 조명 효과는 만족스러웠습니까?", type: "rating" },
      { id: "Q9", text: "공연의 러닝타임 및 프로그램 구성(인터미션 포함)은 적절했습니까?", type: "rating" },
      { id: "Q10", text: "지불하신 티켓 가격 대비 공연의 가치(가성비)는 적절하다고 생각하십니까?", type: "rating" }
    ]
  },
  {
    category: "공연 운영",
    questions: [
      { id: "Q11", text: "하우스 어셔(안내원) 및 현장 스태프는 친절하고 전문적으로 응대했습니까?", type: "rating" },
      { id: "Q12", text: "지연 관객 입장 규정 및 관람 방해 요소에 대한 현장 제어는 적절했습니까?", type: "rating" },
      { id: "Q13", text: "MD(굿즈) 판매처 및 프로그램북 구매 프로세스는 혼잡하지 않고 원활했습니까?", type: "rating" },
      { id: "Q14", text: "공연 시작 전 관람 수칙(휴대전화, 촬영 제한 등)에 대한 안내는 효과적으로 이루어졌습니까?", type: "rating" }
    ]
  },
  {
    category: "극장 시설 운영",
    questions: [
      { 
        id: "Q15", text: "객석 의자의 편안함 및 앞뒤 좌석 간격은 만족스러웠습니까?", type: "rating",
        drillDown: {
          condition: (val: number) => val <= 3,
          id: "Q15-1",
          text: "불편함을 느낀 주된 원인은 무엇입니까?",
          type: "radio",
          options: ["의자 쿠션감 불량", "앞뒤 좌석 간격 협소", "좌석 높낮이 차이로 인한 시야 방해", "기타"]
        }
      },
      { 
        id: "Q16", text: "객석 내 온도(냉난방) 및 공기 상태는 쾌적했습니까?", type: "rating",
        drillDown: {
          condition: (val: number) => val <= 3,
          id: "Q16-1",
          text: "개선이 필요하다고 느끼신 부분은 무엇입니까?",
          type: "radio",
          options: ["실내가 너무 추웠음", "실내가 너무 더웠음", "공기가 탁하고 환기가 잘 안 됨", "기타"]
        }
      },
      { 
        id: "Q17", text: "극장 내 화장실의 청결 상태 및 대기 시간은 만족스러웠습니까?", type: "rating",
        drillDown: {
          condition: (val: number) => val <= 3,
          id: "Q17-1",
          text: "어떤 부분에서 가장 큰 불편을 느끼셨습니까?",
          type: "radio",
          options: ["화장실 칸 수 부족으로 인한 과도한 대기", "위생 및 청결 상태 불량", "화장지, 비누 등 소모품 부족", "이동 동선의 복잡함", "기타"]
        }
      },
      { 
        id: "Q18", text: "로비 대기 공간 및 부대시설(카페, 물품보관소 등) 이용은 편리했습니까?", type: "rating",
        drillDown: {
          condition: (val: number) => val <= 3,
          id: "Q18-1",
          text: "어떤 시설의 개선이 가장 시급합니까?",
          type: "radio",
          options: ["휴식용 의자 및 로비 대기 공간 확충", "물품보관소 운영 방식 및 대기 줄 개선", "식음료 부스 혼잡도 개선", "기타"]
        }
      },
      { 
        id: "Q19", text: "공연장 주차 시설의 확보 및 정산 시스템의 편리성은 어떠했습니까?", type: "rating",
        drillDown: {
          condition: (val: number) => val <= 3,
          id: "Q19-1",
          text: "주차 이용 시 가장 불편했던 사항은 무엇입니까?",
          type: "radio",
          options: ["주차 공간 부족", "사전 정산기 위치 및 조작의 어려움", "출차 시 과도한 대기 시간 발생", "비싼 주차 요금", "기타"]
        }
      },
      { 
        id: "Q20", text: "교통약자(장애인, 임산부 등)를 위한 편의 시설 및 이동 동선 안내는 만족스러웠습니까?", type: "rating",
        drillDown: {
          condition: (val: number) => val <= 3,
          id: "Q20-1",
          text: "개선이 필요한 배리어 프리(Barrier-free) 영역은 어디입니까?",
          type: "radio",
          options: ["휠체어석 위치 및 시야 확보", "엘리베이터 및 전용 램프 설치 확대", "교통약자 전용 안내 서비스 강화", "기타"]
        }
      }
    ]
  },
  {
    category: "종합 및 의견",
    questions: [
      { id: "Q21", text: "이번 공연에서 가장 인상 깊었던 장면이나 아티스트는 누구(무엇)이며, 그 이유는 무엇입니까?", type: "textarea" },
      { id: "Q22", text: "공연 관람 중 가장 불편했거나 향후 반드시 개선되어야 한다고 느끼신 점은 무엇입니까?", type: "textarea" },
      { id: "Q23", text: "공연장 시설(객석, 로비, 주차 등) 중 가장 빠르게 리뉴얼 또는 보완되어야 할 곳과 그 구체적인 이유를 적어주세요.", type: "textarea" },
      { id: "Q24", text: "향후 우리 극장 또는 기획사에서 우선적으로 유치했으면 하는 공연 장르나 희망 작품이 있다면 자유롭게 추천해 주세요.", type: "textarea" },
      { id: "Q25", text: "본 공연을 가족, 친구 등 주변 지인에게 추천할 의향이 있으십니까? 그 이유와 함께 의견을 들려주세요.", type: "textarea" }
    ]
  }
];
