import {ProjectDetail} from './types';
import main from '../../assets/projects/bean-shop/main.webp';
import erd from '../../assets/projects/bean-shop/erd.webp';

// 근거: yoo-jin-k/BeanShop 저장소 README와 코드(Controller, Service, MyBatis 매퍼). 데이터 접근은 MyBatis 매퍼로 구현되어 있습니다.
export const beanShop: ProjectDetail = {
    slug: 'bean-shop',
    name: 'Bean Shop',
    label: '개인 프로젝트 · 완료',
    tagline: '상품을 고르고 주문하기까지, 쇼핑몰의 전체 흐름을 구현했습니다',
    lead:
        '매일 커피를 마시다 나만의 원두 쇼핑몰을 만들어 보고 싶어 시작했습니다. ' +
        '회원가입부터 상품, 장바구니, 주문, 관리자 기능까지 쇼핑몰의 전체 흐름을 이해하는 것이 목표였습니다.',
    facts: [
        {label: '기간', value: '2023.03.01 – 04.17'},
        {label: '형태', value: '개인 프로젝트'},
        {label: '맡은 일', value: '설계 · 백엔드 · 화면 전체'},
        {label: '사용자', value: '구매 회원 · 관리자'},
    ],
    links: [{label: 'GitHub에서 코드 보기', url: 'https://github.com/yoo-jin-k/BeanShop'}],
    hero: {src: main, alt: 'Bean Shop 대표 이미지', width: 1600, height: 800},
    status: [
        {label: '만든 범위', value: '테이블 설계, Spring 백엔드, JSP 화면을 모두 혼자 만들었습니다.'},
        {label: '현재 상태', value: '학습용으로 완료한 프로젝트입니다. 공개 중인 사이트는 없고 코드는 GitHub에서 볼 수 있습니다.'},
    ],
    problems: [
        {title: '익숙하지만 복잡한 주문', text: '늘 쓰던 장바구니와 주문도 직접 만들려면 회원, 상품, 수량, 배송 정보를 함께 다뤄야 합니다.'},
        {title: '구매 화면과 관리 화면', text: '구매하는 사람과 상품을 관리하는 사람에게 필요한 기능이 다릅니다.'},
    ],
    approaches: [
        {title: '5개 테이블로 흐름 구성', text: '회원, 상품, 상품 이미지, 장바구니, 주문으로 나눠 구매 흐름을 연결했습니다.'},
        {title: '관리 기능 분리', text: '회원·상품·주문 관리를 별도 패키지와 화면으로 나눴습니다.'},
    ],
    features: [
        {title: '회원', points: ['회원가입과 아이디 중복 확인', '로그인과 로그아웃, 세션으로 로그인 상태 유지', '마이페이지에서 연락처, 이메일, 주소 등 항목별 정보 수정']},
        {title: '상품', points: ['상품 목록과 상세 화면', '검색어 입력 중 상품명 자동 완성과 검색 결과 목록', '최근 본 상품을 세션에 최대 4개까지 중복 없이 보관', '상품 공유하기']},
        {title: '장바구니', points: ['상품 담기와 중복 확인', '수량 변경과 삭제', '장바구니 상품 주문']},
        {title: '주문', points: ['상품 하나를 바로 주문하거나 장바구니 상품을 수량대로 한 번에 주문', '받는 사람, 배송지, 결제 수단 입력', '기간별 주문 내역 조회와 주문 취소']},
        {title: '관리자', points: ['기간 조건과 페이지 나눔으로 상품, 주문 목록 조회', '주문별 배송 상태 변경', '상품 등록과 항목별 정보, 이미지 수정', '회원 조회와 관리']},
    ],
    decisionsTitle: '구현하면서 신경 쓴 부분',
    decisions: [
        {
            title: '같은 상품을 두 번 담지 않게',
            problem: '이미 담은 상품을 다시 담으면 같은 상품이 여러 줄로 쌓일 수 있습니다.',
            solution: '회원 ID와 상품 ID로 장바구니를 먼저 조회해 이미 담겨 있는지 확인합니다.',
        },
        {
            title: '장바구니 상품을 한 번에 조회',
            problem: '장바구니에는 상품 번호만 있어, 화면에는 상품 정보와 대표 이미지가 더 필요합니다.',
            solution: 'MyBatis의 foreach로 담긴 상품 번호를 IN 조건에 넣고, 상품과 대표 이미지를 한 쿼리로 조회합니다.',
            code: {
                label: 'cart.xml',
                url: 'https://github.com/yoo-jin-k/BeanShop/blob/main/src/main/resources/mybatis/mappers/cart.xml',
                body: `select g.*, d.fileName
from t_shopping_goods g, t_goods_detail_image d
where g.goods_id = d.goods_id
  and d.filetype = 'main_image'
  and g.goods_id in
<foreach item="item" collection="list"
         open="(" separator="," close=")">
  #{item.goods_id}
</foreach>`,
            },
        },
        {
            title: '로그인 전에 누른 주문을 이어서 진행',
            problem: '로그인하지 않은 상태에서 바로 주문을 누르면, 로그인 화면을 거치는 동안 고른 상품과 수량을 잃을 수 있습니다.',
            solution: '주문 정보와 돌아갈 주소를 세션에 저장한 뒤 로그인 화면으로 보냅니다. 로그인이 끝나면 저장한 주소로 forward해 같은 주문서를 이어서 보여 줍니다.',
            code: {
                label: 'OrderControllerImpl.java',
                url: 'https://github.com/yoo-jin-k/BeanShop/blob/main/src/main/java/com/beanshop/order/controller/OrderControllerImpl.java',
                body: `if (isLogOn == null || isLogOn == false) {     // 비로그인
  session.setAttribute("orderInfo", _orderVO);
  session.setAttribute("action", "/order/orderEachGoods.do");
  return new ModelAndView("redirect:/member/loginForm.do");
}

// 로그인 성공 후 (MemberControllerImpl)
if (action != null && action.equals("/order/orderEachGoods.do"))
  mav.setViewName("forward:" + action);    // 주문서로 복귀`,
            },
        },
        {
            title: '주문이 끝난 상품은 장바구니에서 정리',
            problem: '주문한 상품이 장바구니에 남아 있으면 다시 주문할 수 있습니다.',
            solution: '@Transactional이 붙은 주문 서비스 메서드 안에서 주문 저장과 장바구니 삭제를 함께 처리해, 중간에 실패하면 둘 다 되돌립니다.',
        },
        {
            title: '상품 이미지는 상품 저장 뒤에 옮기기',
            problem: '상품 정보 저장이 실패했는데 업로드한 이미지만 남으면, 어떤 상품에도 연결되지 않은 파일이 쌓입니다.',
            solution: '이미지를 먼저 임시 폴더에 올리고, 상품을 DB에 저장해 상품 번호가 생긴 뒤 상품 번호 폴더로 옮깁니다. 저장 중 오류가 나면 임시 파일을 지웁니다.',
        },
        {
            title: '로그인 없이 쓰는 최근 본 상품',
            problem: '상세 화면을 오가다 보면 방금 본 상품을 다시 찾기 어렵습니다.',
            solution: '상세 화면을 열 때 세션의 목록에 같은 상품 번호가 있는지 확인하고, 없을 때만 최대 4개까지 추가합니다. 로그인하지 않아도 쓸 수 있도록 DB가 아닌 세션에 보관했습니다.',
        },
        {
            title: '요청 주소로 화면 이름 정하기',
            problem: '컨트롤러마다 보여 줄 JSP 이름을 직접 적으면 주소와 화면 이름이 어긋나기 쉽습니다.',
            solution: '인터셉터가 요청 주소에서 확장자를 뺀 경로를 화면 이름으로 만들어 넘기고, Apache Tiles가 공통 레이아웃에 끼워 보여 줍니다.',
        },
    ],
    flow: {
        title: '구매 흐름',
        steps: [
            {title: '상품 선택', text: '목록과 상세에서 고릅니다'},
            {title: '장바구니', text: '중복을 확인하고 담습니다'},
            {title: '주문', text: '로그인을 확인하고 배송과 결제 정보를 입력합니다'},
            {title: '주문 조회', text: '기간별 내역을 확인하거나 취소합니다'},
        ],
    },
    diagram: {src: erd, alt: 'Bean Shop ERD. 회원, 주문, 상품, 장바구니, 상품 이미지 테이블의 관계', caption: 'Bean Shop ERD (테이블 5개)', width: 626, height: 679},
    stack: [
        {title: '백엔드', items: ['Java 8', 'Spring MVC', 'MyBatis', 'Spring AOP']},
        {title: '데이터', items: ['Oracle']},
        {title: '화면', items: ['JSP', 'Apache Tiles', 'JavaScript', 'Bootstrap']},
        {title: '환경', items: ['Tomcat 8.5', 'Maven', 'Eclipse', 'DBeaver']},
    ],
    learned:
        '처음 계획보다 기능을 계속 늘리다 보니 정리가 어려워지는 경험을 했습니다. ' +
        '익숙한 주문과 장바구니도 직접 만들면 고려할 것이 많다는 점과, 시작 전에 범위를 정하는 일이 중요하다는 점을 배웠습니다.',
};
