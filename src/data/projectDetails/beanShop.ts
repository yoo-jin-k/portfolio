import {ProjectDetail} from './types';
import main from '../../assets/projects/bean-shop/main.webp';
import erd from '../../assets/projects/bean-shop/erd.webp';

// 근거: yoo-jin-k/BeanShop 저장소 코드와 README. 데이터 접근은 MyBatis 매퍼로 구현되어 있습니다.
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
        {title: '회원', points: ['회원가입', '로그인과 로그아웃', '마이페이지']},
        {title: '상품', points: ['상품 목록과 상세 화면', '최근 본 상품을 세션에 보관', '상품 공유하기']},
        {title: '장바구니', points: ['상품 담기와 중복 확인', '수량 변경과 삭제', '장바구니 상품 주문']},
        {title: '주문', points: ['상품 주문과 배송 정보 입력', '주문 내역 조회', '주문 취소']},
        {title: '관리자', points: ['회원 조회와 관리', '주문 내역 조회', '상품 등록과 수정']},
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
            title: '주문이 끝난 상품은 장바구니에서 정리',
            problem: '주문한 상품이 장바구니에 남아 있으면 다시 주문할 수 있습니다.',
            solution: '주문을 저장한 뒤 주문한 상품을 장바구니에서 지우는 과정을 하나의 서비스 메서드로 묶었습니다.',
        },
    ],
    flow: {
        title: '구매 흐름',
        steps: [
            {title: '상품 선택', text: '목록과 상세에서 고릅니다'},
            {title: '장바구니', text: '중복을 확인하고 담습니다'},
            {title: '주문', text: '배송과 결제 정보를 입력합니다'},
            {title: '주문 조회', text: '내역을 확인하거나 취소합니다'},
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
