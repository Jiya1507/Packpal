import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUserModalOpen } from '../redux/appslice';

const UserProfile = () => {
  const { user, userModal } = useSelector((store) => store.app);
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(setUserModalOpen(!userModal))} className="ml-auto sm:mr-7">
      <img src={user.image} alt="user image" width={50} height={50} className="rounded-full border-2 border-black" />
    </button>
  );
};

export default UserProfile;