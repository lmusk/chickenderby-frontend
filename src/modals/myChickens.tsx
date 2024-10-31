import React, { useCallback, useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import ContentLoader from 'react-content-loader';
import { useDispatch, useSelector } from 'react-redux';
import { IMAGES_URL } from 'src/constant/images';
import { getChickensRequest } from 'src/store/chicken/reducer';
import {
  chickensCountSelector, chickensReachedSelector, chickensSelector, isChickensLoadingSelector,
} from 'src/store/chicken/selector';
import { userWalletIdSelector } from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import chickenImage from 'src/assets/images/chicken.svg';
import { Link } from 'react-router-dom';
import { ChickenImg, ChickenSituationTimer } from 'src/components';
import { getChickenName } from 'src/utils/chicken';

export function MyChickensModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const isLoadingChickens = useSelector(isChickensLoadingSelector);
  const userWalletId = useSelector(userWalletIdSelector);
  const chickens = useSelector(chickensSelector);
  const chickensCount = useSelector(chickensCountSelector);
  const isReached = useSelector(chickensReachedSelector);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoadingChickens || isReached) return;
    onFetchChickens(page + 1);
  }, isLoadingChickens);

  const onFetchChickens = useCallback(
    (pageNumber: number) => {
      if (!userWalletId) {
        return;
      }

      setPage(pageNumber);

      dispatch(getChickensRequest({
        page: pageNumber,
        limit,
        sort: { field: 'name', order: 'ASC' },
        filter: JSON.stringify({ userWalletId }),
      }));
    },
    [dispatch, limit, userWalletId],
  );

  useEffect(() => {
    onFetchChickens(1);
  }, [onFetchChickens]);

  return (
    <Modal
      dialogClassName="my-chickens-modal"
      centered
      show={open}
      size="xl"
      backdrop="static"
    >
      <Modal.Header>
        <h3 className="modal-title">My Chickens</h3>
        <button type="button" className="close" onClick={onClose}>
          {' '}
          <img src={IMAGES_URL.CLOSEICON} alt="" />
          {' '}
        </button>
      </Modal.Header>
      <Modal.Body>
        <h4 className="text-center">
          You have
          {' '}
          {chickensCount}
          {' '}
          {chickensCount > 1 ? 'Chickens' : 'Chicken'}
        </h4>
        {!isLoadingChickens && chickensCount === 0 && (
          <div className="text-center">
            <Link target="blank" to="https://opensea.io/collection/chicken-derby">
              Buy your first chickens here.
            </Link>
          </div>
        )}
        <div className="row mt-4 gy-3">
          {chickens.map((val) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={val.id}>
              <Link
                target="blank"
                to={`/chicken-profile/${val.id}`}
              >
                <div className="coop-box">
                  <Link target="blank" to={`/chicken-profile/${val.id}`}>
                    {' '}
                    <ChickenImg src={val.clothingImage || val.image} size="auto" />
                  </Link>
                  <h3
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{
                      __html: getChickenName(val, true),
                    }}
                  />
                  <ul>
                    <li>
                      <span>{val?.heritage}</span>
                    </li>
                    <li>
                      <span>{val?.perfection}</span>
                    </li>
                    <li>
                      <span>{val?.talent}</span>
                    </li>
                    {/* <li>
                      <span>{val?.situation}</span>
                    </li> */}
                    <li>
                      <ChickenSituationTimer chicken={val} />
                    </li>
                  </ul>
                </div>
              </Link>
            </div>
          ))}
          {isLoadingChickens && (
            <>
              <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="coop-box">
                  <img className="chicken-loading" src={chickenImage} alt="" />
                  <ContentLoader viewBox="0 0 229 470" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                    <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                    <rect x="33" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="123" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="25" y="328" rx="18" ry="18" width="90" height="35" />
                    <rect x="125" y="328" rx="18" ry="18" width="85" height="35" />
                    <rect x="35" y="400" rx="18" ry="18" width="159" height="56" />
                  </ContentLoader>
                </div>
              </div>
              <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="coop-box">
                  <img className="chicken-loading" src={chickenImage} alt="" />
                  <ContentLoader viewBox="0 0 229 470" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                    <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                    <rect x="33" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="123" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="25" y="328" rx="18" ry="18" width="90" height="35" />
                    <rect x="125" y="328" rx="18" ry="18" width="85" height="35" />
                    <rect x="35" y="400" rx="18" ry="18" width="159" height="56" />
                  </ContentLoader>
                </div>
              </div>
              <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="coop-box">
                  <img className="chicken-loading" src={chickenImage} alt="" />
                  <ContentLoader viewBox="0 0 229 470" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                    <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                    <rect x="33" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="123" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="25" y="328" rx="18" ry="18" width="90" height="35" />
                    <rect x="125" y="328" rx="18" ry="18" width="85" height="35" />
                    <rect x="35" y="400" rx="18" ry="18" width="159" height="56" />
                  </ContentLoader>
                </div>
              </div>
              <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="coop-box">
                  <img className="chicken-loading" src={chickenImage} alt="" />
                  <ContentLoader viewBox="0 0 229 470" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                    <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                    <rect x="33" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="123" y="283" rx="18" ry="18" width="80" height="35" />
                    <rect x="25" y="328" rx="18" ry="18" width="90" height="35" />
                    <rect x="125" y="328" rx="18" ry="18" width="85" height="35" />
                    <rect x="35" y="400" rx="18" ry="18" width="159" height="56" />
                  </ContentLoader>
                </div>
              </div>
            </>
          )}
        </div>
        <div ref={lastElementRef} />
      </Modal.Body>
    </Modal>
  );
}
