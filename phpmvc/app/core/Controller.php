<?php

# Folder controllers akan extend dari kelas ini
class Controller {
    public function view($view, $data = [])
    {
        require_once '../app/views/'. $view . '.php';
    }

    public function model($model)
    {
        require_once '../app/models/' . $model . '.php';

        return new $model;
    }
}