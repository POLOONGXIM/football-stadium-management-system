import User from '../models/User.model.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, address },
      { new: true, runValidators: true }
    );
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const addFavorite = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user.favorites.includes(req.params.fieldId)) {
      user.favorites.push(req.params.fieldId);
      await user.save();
    }
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const removeFavorite = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    user.favorites = user.favorites.filter(id => id.toString() !== req.params.fieldId);
    await user.save();
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
