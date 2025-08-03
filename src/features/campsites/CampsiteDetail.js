import { Card, CardImg, CardText, CardBody, Col } from 'reactstrap';
import Error from '../../components/Error';
import Loading from '../../components/Loading';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { selectCampsiteById } from './campsitesSlice';
import CampsiteDetail from './CampsiteDetail';
import CommentsList from '../comments/CommentsList';
import SubHeader from '../../components/SubHeader';
import { Container, Row } from 'reactstrap';


const CampsiteDetailPage = () => {
    const { campsiteId } = useParams();
    console.log('useParams() ID:', campsiteId);
    console.log('Parsed ID:', parseInt(campsiteId));
    console.log('All campsites:', useSelector((state) => state.campsites.campsitesArray));

    const campsite = useSelector(selectCampsiteById(campsiteId));
    console.log('campsite', campsite);

    const isLoading = useSelector((state) => state.campsites.isLoading);
    const errMsg = useSelector((state) => state.campsites.errMsg);
    let content = null;

    if (isLoading) {
        content = <Loading />;
    } else if (errMsg) {
        content = <Error errMsg={errMsg} />;
    } else {
        content = (
            <>
                <CampsiteDetail campsite={campsite} />
                <CommentsList campsiteId={campsiteId} />
            </>
        );
    }

    return (
        <Container>
            {campsite && <SubHeader current={campsite.name} detail={true} />}
            <Row>{content}</Row>
        </Container>
    );
};

export default CampsiteDetailPage;